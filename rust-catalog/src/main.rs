use axum::{
    extract::{Path, State},
    http::StatusCode,
    routing::get,
    Json, Router,
};
use serde::Serialize;
use sqlx::PgPool;

#[derive(Debug, Serialize)]
struct Part {
    sku: String,
    stock: i32,
}

async fn part(
    State(pool): State<Option<PgPool>>,
    Path(sku): Path<String>,
) -> Result<Json<Part>, StatusCode> {
    let sku = sku.trim().to_ascii_uppercase();
    if sku.len() > 48
        || sku.is_empty()
        || !sku.bytes().all(|v| v.is_ascii_alphanumeric() || v == b'-')
    {
        return Err(StatusCode::BAD_REQUEST);
    }
    let stock = if let Some(db) = pool {
        sqlx::query_scalar::<_, i32>("SELECT stock FROM demo_parts WHERE sku = $1")
            .bind(&sku)
            .fetch_optional(&db)
            .await
            .map_err(|_| StatusCode::SERVICE_UNAVAILABLE)?
    } else {
        match sku.as_str() {
            "FILTER-7" => Some(14),
            "SEAL-20" => Some(0),
            _ => None,
        }
    };
    Ok(Json(Part {
        sku,
        stock: stock.ok_or(StatusCode::NOT_FOUND)?,
    }))
}

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let pool = match std::env::var("DATABASE_URL") {
        Ok(url) => Some(PgPool::connect(&url).await?),
        Err(std::env::VarError::NotPresent) => None,
        Err(err) => return Err(err.into()),
    };
    let app = Router::new()
        .route("/parts/{sku}", get(part))
        .with_state(pool);
    let listener = tokio::net::TcpListener::bind("127.0.0.1:3080").await?;
    axum::serve(listener, app).await?;
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    async fn lookup(s: &str) -> Result<i32, StatusCode> {
        part(State(None), Path(s.into())).await.map(|p| p.stock)
    }
    #[tokio::test]
    async fn handles_stock_and_bad_input() {
        assert_eq!(lookup(" filter-7 ").await, Ok(14));
        assert_eq!(lookup("seal-20").await, Ok(0));
        assert_eq!(lookup("unknown").await, Err(StatusCode::NOT_FOUND));
        assert_eq!(lookup("//").await, Err(StatusCode::BAD_REQUEST));
    }
    #[tokio::test]
    #[ignore = "requires a seeded local PostgreSQL database"]
    async fn postgres_lookup() {
        let pool = PgPool::connect(&std::env::var("TEST_DATABASE_URL").unwrap())
            .await
            .unwrap();
        let p = part(State(Some(pool)), Path("filter-7".into()))
            .await
            .unwrap();
        assert_eq!(p.stock, 14);
    }
}
