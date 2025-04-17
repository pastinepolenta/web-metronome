import clickBufferData from '../../data/clickBufferData'

const audioCtx = new window.AudioContext();

let nextTickTime = 0;
const scheduleAheadTime = 0.1; // seconds
const lookahead = 20; // milliseconds
const attack = 0.002
let isRunning = false;
let schedulerTimerID = null;
const BANDPASSQ = 10
const DURATION = 0.05;
const SAMPLE_RATE = 8000
const CHANNELS_COUNT = 1
const BUFFER_SIZE = SAMPLE_RATE * DURATION * CHANNELS_COUNT
let tickBuffer = null;

createTickBuffer()

function generateWhiteNoise(buffer) {
  // Fill the buffer with white noise;
  // just random values between -1.0 and 1.0
  for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
    // This gives us the actual ArrayBuffer that contains the data
    const nowBuffering = buffer.getChannelData(channel);
    for (let i = 0; i < buffer.length; i++) {
      nowBuffering[i] = clickBufferData[i] * 2 - 1;
    }

    // Normalize it
    let max = Math.max(...nowBuffering.map(Math.abs));
    for (let i = 0; i < BUFFER_SIZE; i++) {
      nowBuffering[i] /= max;
    }

    return buffer
  }
}

function createTickBuffer() {
  const buffer = audioCtx.createBuffer(CHANNELS_COUNT, BUFFER_SIZE, SAMPLE_RATE);
  tickBuffer = generateWhiteNoise(buffer)
}

function playWoodTickAt(time) {
  const source = audioCtx.createBufferSource();
  source.buffer = tickBuffer;

  const bandpass = audioCtx.createBiquadFilter();
  bandpass.type = 'bandpass';
  bandpass.frequency.setValueAtTime(1250, time);
  bandpass.Q.setValueAtTime(BANDPASSQ, time);

  const gainNode = audioCtx.createGain();
  gainNode.gain.setValueAtTime(0.0001, time);
  gainNode.gain.exponentialRampToValueAtTime(1.0, time + attack);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, time + DURATION);

  source.connect(bandpass);
  bandpass.connect(gainNode);

  const compressor = audioCtx.createDynamicsCompressor();
  compressor.threshold.setValueAtTime(-10, time);
  compressor.knee.setValueAtTime(1, time);
  compressor.ratio.setValueAtTime(20, time);
  compressor.attack.setValueAtTime(0.1, time);
  compressor.release.setValueAtTime(0.15, time);

  gainNode.connect(compressor);


  const masterGain = audioCtx.createGain();
  masterGain.gain.value = 10;

  compressor.connect(masterGain)
  masterGain.connect(audioCtx.destination);

  source.start(time);
}

function scheduler(bpm) {
  const currentTime = audioCtx.currentTime;
  while (nextTickTime < currentTime + scheduleAheadTime) {
    playWoodTickAt(nextTickTime);
    nextTickTime += 60 / bpm;
  }
}

function scheduleLoop(bpm) {
  scheduler(bpm);
  if (isRunning) {
    schedulerTimerID = setTimeout(() => scheduleLoop(bpm), lookahead);
  }
}

export async function startMetronome(bpm) {
  await audioCtx.resume();
  if (!isRunning) {
    nextTickTime = audioCtx.currentTime + 0.1; // Give it a slight head start
    isRunning = true;
    scheduleLoop(bpm);
  }
}

export function stopMetronome() {
  isRunning = false;
  clearTimeout(schedulerTimerID);
}