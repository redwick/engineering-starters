import { Component, OnDestroy } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';

@Component({
  selector: 'local-player',
  standalone: true,
  styles: [`
    main{max-width:820px;margin:auto;padding:5vw}
    h1{letter-spacing:-.05em;font-size:clamp(34px,6vw,64px);margin:0 0 16px}
    video{margin:24px 0 10px;width:100%;aspect-ratio:16/9;background:#080908;border-radius:12px}
    section{display:flex;gap:14px;align-items:center;flex-wrap:wrap}
    button,input::file-selector-button{background:#ff744b;border:none;border-radius:24px;padding:12px 18px;font:inherit;color:#161615;cursor:pointer}
    input[type=range]{accent-color:#ff744b;flex:1}
    output{font-variant-numeric:tabular-nums}
  `],
  template: `
    <main>
      <h1>Local video review</h1>
      <input #file type="file" accept="video/*" aria-label="Video file"
             (change)="open(file.files?.item(0))">
      @if (src) {
        <video #player [src]="src" playsinline preload="metadata"
               (loadedmetadata)="duration=player.duration"
               (timeupdate)="position=player.currentTime"
               (play)="playing=true" (pause)="playing=false"
               (error)="error='This video cannot be decoded in this browser.'"></video>
        <section>
          <button (click)="toggle(player)" [disabled]="!duration">{{playing?'Pause':'Play'}}</button>
          <input #timeline type="range" min="0" [max]="duration" step="0.05"
                 [value]="position" (input)="player.currentTime=timeline.valueAsNumber"
                 aria-label="Seek in seconds">
          <output>{{clock(position)}} / {{clock(duration)}}</output>
          <button (click)="player.muted=!player.muted">{{player.muted?'Unmute':'Mute'}}</button>
        </section>
      }
      @if (error) {<p role="alert">{{error}}</p>}
    </main>`
})
class LocalPlayer implements OnDestroy {
  src = '';
  playing = false;
  error = '';
  position = 0;
  duration = 0;

  open(file?: File | null) {
    if (!file) return;
    if (this.src) URL.revokeObjectURL(this.src);
    this.src = URL.createObjectURL(file);
    this.playing = false;
    this.error = '';
    this.position = this.duration = 0;
  }

  async toggle(player: HTMLVideoElement) {
    if (!player.paused) { player.pause(); return; }
    try { await player.play(); }
    catch { this.error = 'Playback failed. Try a different video.'; }
  }

  clock(t: number) {
    return Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
  }
  ngOnDestroy() { if (this.src) URL.revokeObjectURL(this.src); }
}

bootstrapApplication(LocalPlayer).catch(console.error);
