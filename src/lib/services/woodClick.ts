const audioCtx = new window.AudioContext();

let nextTickTime = 0;
const scheduleAheadTime = 0.1; // seconds
const lookahead = 10; // milliseconds
const attack = 0.002
let isRunning = false;
let schedulerTimerID = null;
const BANDPASSQ = 5
const duration = 0.05;

let tickBuffer = null;

createTickBuffer()

function createTickBuffer() {
  const bufferSize = audioCtx.sampleRate * duration;
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1);
  }

  // Normalize it
  let max = Math.max(...data.map(Math.abs));
  for (let i = 0; i < bufferSize; i++) {
    data[i] /= max;
  }

  tickBuffer = buffer;
}

function playWoodTickAt(time) {
  const source = audioCtx.createBufferSource();
  source.buffer = tickBuffer;

  const bandpass = audioCtx.createBiquadFilter();
  bandpass.type = 'bandpass';
  bandpass.frequency.setValueAtTime(1200, time);
  bandpass.Q.setValueAtTime(BANDPASSQ, time);

  const masterGain = audioCtx.createGain();
  masterGain.gain.value = 10;

  const gainNode = audioCtx.createGain();
  gainNode.gain.setValueAtTime(0.0001, time);
  gainNode.gain.exponentialRampToValueAtTime(1.0, time + attack);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, time + duration);

  source.connect(bandpass);
  bandpass.connect(gainNode);

  const compressor = audioCtx.createDynamicsCompressor();
  compressor.threshold.setValueAtTime(-10, time);
  compressor.knee.setValueAtTime(30, time);
  compressor.ratio.setValueAtTime(12, time);
  compressor.attack.setValueAtTime(0.003, time);
  compressor.release.setValueAtTime(0.25, time);

  gainNode.connect(masterGain);
  masterGain.connect(compressor)
  compressor.connect(audioCtx.destination);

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

export async function startMetronome(item) {
  await audioCtx.resume();
  const bpm = item.bpm + (item.extra || 0)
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