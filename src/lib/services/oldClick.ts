const CLICK_FREQUENCY = 500;
// const real = new Float32Array([0, 1, 0, 1, 1, 0])
// const imag = new Float32Array([1, -.1, -.1, -0.1, -.1, -1]);
// const real = new Float32Array(2)
// const imag = new Float32Array(2)

const real = new Float32Array([
  0, // DC offset
  1, // 100
  // 0, // 200
  // .1, // 300
  // .1, // 400
  // 0, // 500
  // .1, // 600
  // .1, // 700
  // .3, // 800
  // .5, // 900
  // .5, // 1000
  // .5, // 1100
  // 1, // 1200
  // 1, // 1300
  // .5, // 1400
  // .5, // 1500
  // .5, // 1600
  // .4, // 1700
  // .4, // 1800
  // .4, // 1900
  // .4, // 2000
  // .4, // 2100
  // .4, // 2200
  // .4, // 2300
  // .4, // 2400
  // 0, // 2500
  // .4, // 2600
  // 0, // 2700
  // .8, // 2800
  // .5, // 2900
  // .8, // 3000
  // .4, // 3100
  // .4, // 3200
  // .4, // 3300
  // .4, // 3400
  // .4, // 3500
  // 0, // 3600
  // 0, // 3700
  // 0, // 3800
  // 0, // 3900
  // .4, // 4000
  // .4, // 4100
  // .4, // 4200
  // .4, // 4300
  // .4, // 4400
  // .4, // 4500
  // .4, // 4600
  // .4, // 4700
  // .4, // 4800
  // .4, // 4900
  // .4, // 5000
  // .4, // 5100
  // .4, // 5200
  // .4, // 5300
  // .4, // 5400
  // .4, // 5500
  // .4, // 5600
  // .4, // 5700
  // .4, // 5800
  // .4, // 5900
  // .4, // 6000
]);
const imag = new Float32Array(real.length);

const SAMPLE_RATE = 48000


let audioContext: AudioContext;
let gainNode: GainNode
let oscillator: OscillatorNode

audioContext = new AudioContext({
  latencyHint: 'interactive',
  sampleRate: SAMPLE_RATE
});

const periodicWave = audioContext.createPeriodicWave(
  real,
  imag,
  { disableNormalization: true }
);

const noteLength = 0.2;
const maximumSongMinutes = 30;
const maximumSongSeconds = maximumSongMinutes * 60

const loopSound = (bpm: number) => {
  const currentTime = audioContext.currentTime
  gainNode.gain.setValueAtTime(0, currentTime);
  oscillator.start()
  const beatFrequencyInSeconds = 60 / bpm

  for (
    let index = currentTime; index < maximumSongSeconds; index += beatFrequencyInSeconds
  ) {
    const muteTime = index + noteLength
    //gainNode.gain.setValueAtTime(0, muteTime)
    //gainNode.gain.setValueAtTime(1, index)
    gainNode.gain.setValueAtTime(1, index);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, muteTime);
  }
};

export const startMetronome = (item) => {
  oscillator = audioContext.createOscillator();
  gainNode = audioContext.createGain();
  oscillator.frequency.value = CLICK_FREQUENCY
  oscillator.setPeriodicWave(periodicWave)
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  loopSound(item.bpm + (item.extra || 0));
}

export const stopMetronome = () => {
  if (oscillator) {
    if (oscillator.context.state === 'running') {
      oscillator.stop()
    }
    oscillator = undefined
  }
}