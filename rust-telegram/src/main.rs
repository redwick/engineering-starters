use serde_json::{json, Value};
use std::io::{self, Read};

fn route(update: &Value) -> Option<Value> {
    let msg = update.get("message")?;
    let chat = msg["chat"]["id"].as_i64()?;
    let mut args = msg["text"].as_str()?.split_whitespace();
    let command = args.next()?.split('@').next()?;
    let reply = match command {
        "/start" | "/help" => "Available commands: /stock FILTER-7, /stock SEAL-20",
        "/stock" => match args.next()?.to_ascii_uppercase().as_str() {
            "FILTER-7" => "FILTER-7: 14",
            "SEAL-20" => "SEAL-20: 0",
            _ => "Part not found",
        },
        _ => return None,
    };
    Some(json!({"method":"sendMessage", "chat_id":chat, "text":reply}))
}
fn main() -> Result<(), Box<dyn std::error::Error>> {
    let mut s = String::new();
    io::stdin().read_to_string(&mut s)?;
    let input: Value = serde_json::from_str(&s)?;
    if let Some(reply) = route(&input) {
        println!("{reply}");
    }
    Ok(())
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn routes_a_group_command() {
        let event = json!({"message":{"chat":{"id":-42},"text":"/stock@partsbot seal-20"}});
        assert_eq!(
            route(&event).unwrap(),
            json!({"method":"sendMessage","chat_id":-42,"text":"SEAL-20: 0"})
        );
    }
    #[test]
    fn ignores_unrelated_events() {
        assert_eq!(route(&json!({"edited_message":{}})), None);
    }
}
