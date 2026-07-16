(() => {
  'use strict';

  class SoundService {
    constructor(source, poolSize = 6) {
      this.nextIndex = 0;
      this.players = Array.from({ length: poolSize }, () => {
        const player = new Audio(source);
        player.preload = 'auto';
        return player;
      });
    }

    prepare() {
      for (const player of this.players) {
        try {
          player.load();
        } catch {
          // 파일이 없거나 오디오 초기화에 실패해도 앱은 계속 동작한다.
        }
      }
    }

    play() {
      const availablePlayer = this.players.find((player) => player.paused || player.ended);
      const player = availablePlayer ?? this.players[this.nextIndex];
      this.nextIndex = (this.nextIndex + 1) % this.players.length;

      try {
        player.currentTime = 0;
        const playback = player.play();
        if (playback) {
          playback.catch(() => {});
        }
      } catch {
        // 재생 실패는 키캡 상호작용을 중단시키지 않는다.
      }
    }
  }

  window.SoundService = SoundService;
})();

