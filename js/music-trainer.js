window.MusicTrainerCore = (() => {
  const NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  const STRING_TUNING = Array.of(64, 59, 55, 50, 45, 40);
  const STRING_LABELS = ["e", "B", "G", "D", "A", "E"];
  const DEGREE_NAMES = ["1", "b2", "2", "b3", "3", "4", "b5", "5", "b6", "6", "b7", "7"];

  const OPEN_SHAPES = {
    major: {
      C: [
        { id: "open_maj", label: "C Major", frets: [0, 1, 0, 2, 3, null], fingers: ["", "1", "", "2", "3", ""] },
        { id: "open_maj7", label: "Cmaj7", frets: [0, 0, 0, 2, 3, null], fingers: ["", "", "", "2", "3", ""] }
      ],
      A: [
        { id: "open_maj", label: "A Major", frets: [0, 2, 2, 2, 0, null], fingers: ["", "3", "2", "1", "", ""] },
        { id: "open_maj7", label: "Amaj7", frets: [0, 2, 1, 2, 0, null], fingers: ["", "3", "1", "2", "", ""] }
      ],
      G: [
        { id: "open_maj", label: "G Major", frets: Array.of(3, 0, 0, 0, 2, 3), fingers: ["4", "", "", "", "1", "2"] },
        { id: "open_maj7", label: "Gmaj7", frets: Array.of(2, 0, 0, 0, 2, 3), fingers: ["2", "", "", "", "1", "3"] }
      ],
      E: [
        { id: "open_maj", label: "E Major", frets: Array.of(0, 0, 1, 2, 2, 0), fingers: ["", "", "1", "3", "2", ""] },
        { id: "open_maj7", label: "Emaj7", frets: Array.of(0, 0, 1, 1, 2, 0), fingers: ["", "", "2", "1", "3", ""] }
      ],
      D: [
        { id: "open_maj", label: "D Major", frets: [2, 3, 2, 0, null, null], fingers: ["2", "3", "1", "", "", ""] },
        { id: "open_maj7", label: "Dmaj7", frets: [2, 2, 2, 0, null, null], fingers: ["1", "1", "1", "", "", ""] }
      ]
    },
    minor: {
      A: [
        { id: "open_min", label: "A Minor", frets: [0, 1, 2, 2, 0, null], fingers: ["", "1", "3", "2", "", ""] },
        { id: "open_m7", label: "Am7", frets: [0, 1, 0, 2, 0, null], fingers: ["", "1", "", "2", "", ""] }
      ],
      E: [
        { id: "open_min", label: "E Minor", frets: Array.of(0, 0, 0, 2, 2, 0), fingers: ["", "", "", "3", "2", ""] },
        { id: "open_m7", label: "Em7", frets: Array.of(0, 0, 0, 0, 2, 0), fingers: ["", "", "", "", "2", ""] }
      ],
      D: [
        { id: "open_min", label: "D Minor", frets: [1, 3, 2, 0, null, null], fingers: ["1", "3", "2", "", "", ""] },
        { id: "open_m7", label: "Dm7", frets: [1, 1, 2, 0, null, null], fingers: ["1", "1", "2", "", "", ""] }
      ]
    }
  };

  const CAGED_SHAPES = {
    major: [
      { id: "caged_c", label: "C Shape", baseRoot: 0, offsets: [0, 1, 0, 2, 3, null], fingers: ["1", "2", "1", "3", "4", ""] },
      { id: "caged_a", label: "A Shape", baseRoot: 9, offsets: [0, 2, 2, 2, 0, null], fingers: ["1", "3", "3", "3", "1", ""] },
      { id: "caged_g", label: "G Shape", baseRoot: 7, offsets: Array.of(3, 0, 0, 0, 2, 3), fingers: ["4", "1", "1", "1", "2", "3"] },
      { id: "caged_e", label: "E Shape", baseRoot: 4, offsets: Array.of(0, 0, 1, 2, 2, 0), fingers: ["1", "1", "2", "4", "3", "1"] },
      { id: "caged_d", label: "D Shape", baseRoot: 2, offsets: [2, 3, 2, 0, null, null], fingers: ["3", "4", "2", "1", "", ""] }
    ],
    minor: [
      { id: "caged_cm", label: "Cm Shape", baseRoot: 0, offsets: [null, 1, 0, 1, 3, null], fingers: ["", "2", "1", "3", "4", ""] },
      { id: "caged_am", label: "Am Shape", baseRoot: 9, offsets: [0, 1, 2, 2, 0, null], fingers: ["1", "2", "4", "3", "1", ""] },
      { id: "caged_gm", label: "Gm Shape", baseRoot: 7, offsets: Array.of(3, 3, 0, 0, 1, 3), fingers: ["3", "4", "1", "1", "1", "2"] },
      { id: "caged_em", label: "Em Shape", baseRoot: 4, offsets: Array.of(0, 0, 0, 2, 2, 0), fingers: ["1", "1", "1", "4", "3", "1"] },
      { id: "caged_dm", label: "Dm Shape", baseRoot: 2, offsets: [1, 3, 2, 0, null, null], fingers: ["2", "4", "3", "1", "", ""] }
    ]
  };

  const EXTENDED_SHAPES = {
    major: [
      { id: "ext_7_e", label: "7 (E-Shape)", baseRoot: 4, offsets: Array.of(0, 0, 1, 0, 2, 0), fingers: ["1", "1", "2", "1", "3", "1"] },
      { id: "ext_7_a", label: "7 (A-Shape)", baseRoot: 9, offsets: [0, 2, 0, 2, 0, null], fingers: ["1", "3", "1", "2", "1", ""] },
      { id: "ext_maj7_e", label: "Maj7 (E-Shape)", baseRoot: 4, offsets: [null, 0, 1, 1, null, 0], fingers: ["", "2", "4", "3", "", "1"] },
      { id: "ext_maj7_a", label: "Maj7 (A-Shape)", baseRoot: 9, offsets: [0, 2, 1, 2, 0, null], fingers: ["1", "3", "2", "4", "1", ""] },
      { id: "ext_9_a", label: "9 (A-Shape)", baseRoot: 9, offsets: [null, 2, 2, 1, 0, null], fingers: ["", "3", "4", "1", "2", ""] }
    ],
    minor: [
      { id: "ext_m7_e", label: "m7 (E-Shape)", baseRoot: 4, offsets: Array.of(0, 0, 0, 0, 2, 0), fingers: ["1", "1", "1", "1", "3", "1"] },
      { id: "ext_m7_a", label: "m7 (A-Shape)", baseRoot: 9, offsets: [0, 1, 0, 2, 0, null], fingers: ["1", "2", "1", "3", "1", ""] },
      { id: "ext_m7b5_a", label: "m7b5 (A-Shape)", baseRoot: 9, offsets: [null, 1, 0, 1, 0, null], fingers: ["", "3", "1", "2", "1", ""] },
      { id: "ext_m9_a", label: "m9 (A-Shape)", baseRoot: 9, offsets: [null, 2, 0, 0, 0, null], fingers: ["", "4", "1", "1", "2", ""] }
    ]
  };

  const SCALES = {
    Basic: [
      { id: "ionian", label: "Major (Ionian)", intervals: Array.of(0, 2, 4, 5, 7, 9, 11) },
      { id: "aeolian", label: "Natural Minor", intervals: Array.of(0, 2, 3, 5, 7, 8, 10) },
      { id: "dorian", label: "Dorian", intervals: Array.of(0, 2, 3, 5, 7, 9, 10) },
      { id: "mixolydian", label: "Mixolydian", intervals: Array.of(0, 2, 4, 5, 7, 9, 10) },
      { id: "lydian", label: "Lydian", intervals: Array.of(0, 2, 4, 6, 7, 9, 11) },
      { id: "phrygian", label: "Phrygian", intervals: Array.of(0, 1, 3, 5, 7, 8, 10) },
      { id: "harmonic_min", label: "Harmonic Minor", intervals: Array.of(0, 2, 3, 5, 7, 8, 11) }
    ],
    Pentatonic: [
      { id: "maj_pent", label: "Major Pentatonic", intervals: Array.of(0, 2, 4, 7, 9) },
      { id: "min_pent", label: "Minor Pentatonic", intervals: Array.of(0, 3, 5, 7, 10) },
      { id: "blues", label: "Blues Scale", intervals: Array.of(0, 3, 5, 6, 7, 10) }
    ],
    Triad: [
      { id: "arp_maj", label: "Major Triad (1-3-5)", intervals: Array.of(0, 4, 7) },
      { id: "arp_min", label: "Minor Triad (1-b3-5)", intervals: Array.of(0, 3, 7) },
      { id: "arp_dom7", label: "Dominant 7 (1-3-5-b7)", intervals: Array.of(0, 4, 7, 10) },
      { id: "arp_maj7", label: "Major 7 (1-3-5-7)", intervals: Array.of(0, 4, 7, 11) },
      { id: "arp_m7", label: "Minor 7 (1-b3-5-b7)", intervals: Array.of(0, 3, 7, 10) }
    ]
  };

  const PROGRESSIONS = {
    "I - IV - V (Classic Rock / Blues)": [
      { roman: "I", offset: 0, minor: false, triadInv: 0 },
      { roman: "IV", offset: 5, minor: false, triadInv: 2 },
      { roman: "V", offset: 7, minor: false, triadInv: 1 }
    ],
    "I - V - vi - IV (Pop / Modern Anthem)": [
      { roman: "I", offset: 0, minor: false, triadInv: 0 },
      { roman: "V", offset: 7, minor: false, triadInv: 1 },
      { roman: "vi", offset: 9, minor: true, triadInv: 1 },
      { roman: "IV", offset: 5, minor: false, triadInv: 2 }
    ],
    "ii - V - I (Jazz Turnaround)": [
      { roman: "ii", offset: 2, minor: true, triadInv: 0 },
      { roman: "V", offset: 7, minor: false, triadInv: 1 },
      { roman: "I", offset: 0, minor: false, triadInv: 0 }
    ],
    "I - ii - V (Upbeat Jazz Turnaround)": [
      { roman: "I", offset: 0, minor: false, triadInv: 0 },
      { roman: "ii", offset: 2, minor: true, triadInv: 0 },
      { roman: "V", offset: 7, minor: false, triadInv: 1 }
    ],
    "I - vi - IV - V (50s / Doo-Wop)": [
      { roman: "I", offset: 0, minor: false, triadInv: 0 },
      { roman: "vi", offset: 9, minor: true, triadInv: 1 },
      { roman: "IV", offset: 5, minor: false, triadInv: 2 },
      { roman: "V", offset: 7, minor: false, triadInv: 1 }
    ],
    "i - bVII - bVI - V (Andalusian / Minor Rock)": [
      { roman: "i", offset: 0, minor: true, triadInv: 0 },
      { roman: "bVII", offset: 10, minor: false, triadInv: 2 },
      { roman: "bVI", offset: 8, minor: false, triadInv: 2 },
      { roman: "V", offset: 7, minor: false, triadInv: 1 }
    ],
    "I - IV - I - V - IV - I (12-Bar Blues)": [
      { roman: "I", offset: 0, minor: false, triadInv: 0 },
      { roman: "IV", offset: 5, minor: false, triadInv: 2 },
      { roman: "I", offset: 0, minor: false, triadInv: 0 },
      { roman: "V", offset: 7, minor: false, triadInv: 1 },
      { roman: "IV", offset: 5, minor: false, triadInv: 2 },
      { roman: "I", offset: 0, minor: false, triadInv: 0 }
    ],
    "vi - IV - I - V (Minor-Start Pop)": [
      { roman: "vi", offset: 9, minor: true, triadInv: 1 },
      { roman: "IV", offset: 5, minor: false, triadInv: 2 },
      { roman: "I", offset: 0, minor: false, triadInv: 0 },
      { roman: "V", offset: 7, minor: false, triadInv: 1 }
    ],
    "I - bVII - IV - I (Mixolydian Rock)": [
      { roman: "I", offset: 0, minor: false, triadInv: 0 },
      { roman: "bVII", offset: 10, minor: false, triadInv: 2 },
      { roman: "IV", offset: 5, minor: false, triadInv: 2 },
      { roman: "I", offset: 0, minor: false, triadInv: 0 }
    ],
    "i - iv - v (Natural Minor Blues)": [
      { roman: "i", offset: 0, minor: true, triadInv: 0 },
      { roman: "iv", offset: 5, minor: true, triadInv: 2 },
      { roman: "v", offset: 7, minor: true, triadInv: 1 }
    ]
  };


  return { NOTES, STRING_TUNING, STRING_LABELS, DEGREE_NAMES, OPEN_SHAPES, CAGED_SHAPES, EXTENDED_SHAPES, SCALES, PROGRESSIONS };
})();


window.MusicTrainerAudio = (() => {
  const { STRING_TUNING } = window.MusicTrainerCore;

  function buildTriadVoicing(rootIdx, isMinor, groupNum, invType) {
    const intervals = isMinor ? Array.of(0, 3, 7) : Array.of(0, 4, 7);
    const degOrder = invType === 0 ? Array.of(0, 1, 2) : invType === 1 ? Array.of(1, 2, 0) : Array.of(2, 0, 1);
    const stringIndices = groupNum === 1 ? Array.of(2, 1, 0)
      : groupNum === 2 ? Array.of(3, 2, 1)
      : groupNum === 3 ? Array.of(4, 3, 2)
      : Array.of(5, 4, 3);

    const frets = [null, null, null, null, null, null];
    const fingers = ["", "", "", "", "", ""];

    const bassStr = stringIndices.at(0);
    const bassTargetPc = (rootIdx + intervals[degOrder.at(0)]) % 12;
    let bassFret = (bassTargetPc - (STRING_TUNING[bassStr] % 12) + 12) % 12;
    if (bassFret === 0) bassFret = 12;
    if (bassFret > 12) bassFret -= 12;

    frets[bassStr] = bassFret;
    let prevMidi = STRING_TUNING[bassStr] + bassFret;

    for (let i = 1; i < 3; i++) {
      const sIdx = stringIndices[i];
      const targetPc = (rootIdx + intervals[degOrder[i]]) % 12;
      let f = (targetPc - (STRING_TUNING[sIdx] % 12) + 12) % 12;
      while (STRING_TUNING[sIdx] + f <= prevMidi) f += 12;
      if (f > 15) f -= 12;
      frets[sIdx] = f;
      prevMidi = STRING_TUNING[sIdx] + f;
    }

    const active = stringIndices.map(s => ({ s, f: frets[s] })).sort((a, b) => a.f - b.f || b.s - a.s);
    const minF = active.at(0).f;
    active.forEach((item, idx) => {
      if (item.f === minF) fingers[item.s] = "1";
      else if (item.f === minF + 1) fingers[item.s] = "2";
      else fingers[item.s] = idx === 2 && active.at(1).f === item.f ? "4" : "3";
    });

    const invNames = ["Root", "1st Inv", "2nd Inv"];
    return {
      id: `triad_${isMinor ? "min" : "maj"}_g${groupNum}_i${invType}`,
      label: `Group ${groupNum} (${groupNum}-${groupNum + 1}-${groupNum + 2}) ${invNames[invType]}`,
      frets,
      fingers
    };
  }

  let audioCtx = null;
  function getAudioCtx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  function playPluckedMidi(midi, delay = 0, duration = 1.1) {
    const ctx = getAudioCtx();
    const now = ctx.currentTime + delay;
    const freq = 440 * Math.pow(2, (midi - 69) / 12);
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc1.type = "triangle";
    osc2.type = "sawtooth";
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(freq * 5, now);
    filter.frequency.exponentialRampToValueAtTime(freq * 1.4, now + duration);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration);
    osc2.stop(now + duration);
  }

  function playFeedbackTone(isPass) {
    const ctx = getAudioCtx();
    const now = ctx.currentTime;
    const notes = isPass ? Array.of(523.25, 659.25) : Array.of(196.0, 185.0);
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = isPass ? "triangle" : "sawtooth";
      osc.frequency.setValueAtTime(freq, now + i * 0.11);
      gain.gain.setValueAtTime(0.14, now + i * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.11 + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.11);
      osc.stop(now + i * 0.11 + 0.26);
    });
  }

  function playMetronomeClick(isAccent) {
    const ctx = getAudioCtx();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(isAccent ? 1100 : 760, now);
    gain.gain.setValueAtTime(isAccent ? 0.22 : 0.13, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  return { buildTriadVoicing, playPluckedMidi, playFeedbackTone, playMetronomeClick };
})();

window.MusicTrainerBoard = (() => {
  const {
    NOTES,
    STRING_TUNING,
    STRING_LABELS,
    DEGREE_NAMES,
    OPEN_SHAPES,
    CAGED_SHAPES,
    EXTENDED_SHAPES,
    SCALES,
    PROGRESSIONS
  } = window.MusicTrainerCore;

  const { buildTriadVoicing, playPluckedMidi } = window.MusicTrainerAudio;

  const state = {
    mode: "chords",
    view: "neck",
    labelMode: "notes",
    root: 0,
    chordCategory: "Triad",
    chordQuality: "major",
    chordVoicingId: "caged_c",
    triadGroup: 1,
    triadInversion: 0,
    scaleFamily: "Basic",
    scaleId: "ionian",
    showSections: false,
    cagedSection: "E",
    selectedDegrees: new Set(Array.of(0)),
    accidentalMode: "sharp",   // sharp | flat
    quizType: "find_note",
    quizQuestion: null,
    quizScore: { pass: 0, total: 0 },
    quizFeedback: null,
    quizType: "find_note",
    quizLevel: 1,              // 1 | 2 | 3 | 4
    quizQuality: "both",       // major | minor | both
    quizTriadGroup: "all",     // "1" | "2" | "3" | "4" | "all"
    quizFretMode: "all",       // "all" | "range"
    quizFretMin: 0,
    quizFretMax: 5,
    quizTimerActive: false,
    quizIntervalSec: 5,
    quizTimeLeft: 5,
    quizTimerId: null,
    quizQuestionStart: 0,
    quizTotalTimeMs: 0,
    quizTimedCount: 0,
    quizVoiceActive: false,
    quizPickedShape: null,
    quizPickedRoot: null,
    quizQuestion: null,
    quizScore: { pass: 0, total: 0 },
    quizFeedback: null,
    practiceCategory: "progressions", // progressions | runs | arpeggios
    progName: "I - IV - V (Classic Rock / Blues)",
    progStyle: "open",                // open | caged_zone | caged_shape | triads
    progCagedShape: "E",              // C | A | G | E | D
    progTriadGroup: "1",              // "1" | "2" | "3" | "4" | "all"
    runType: "triads_form",           // triads_form | caged_walk | octave_sprint
    runQuality: "major",              // major | minor
    runGroup: "1",                    // "1" | "2" | "3" | "4" | "all"
    arpForm: "C",                     // C | A | G | E | D
    arpFamily: "Chords",              // Chords | Pentatonic | Diatonic
    arpPatternId: "arp_maj",
    arpDirection: "asc",              // asc | desc
    arpLoopMode: "1",                 // 1 (Single) | loop
    arpSubdiv: 1,                     // 1 (Quarter) | 2 (Eighth)
    metronomeOn: false,
    metroTimer: null,
    metroBeat: 0,
    practiceStep: 0,
    practiceSound: true,
    bpm: 90,
    isPlaying: false,
    playTimer: null
  };

  function getVoicingsForCategory(cat, quality, rootIdx) {
    if (cat === "Open") {
      const rootName = NOTES[rootIdx];
      const byQuality = OPEN_SHAPES[quality] || {};
      return byQuality[rootName] || Array.of({
        id: "open_fallback",
        label: `No Open ${rootName} ${quality === "minor" ? "Minor" : "Major"} (Use CAGED)`,
        frets: Array.of(null, null, null, null, null, null),
        fingers: Array.of("", "", "", "", "", "")
      });
    }
    const source = cat === "CAGED" ? CAGED_SHAPES : EXTENDED_SHAPES;
    const templates = source[quality] || new Array();
    return templates.map(tpl => {
      const shift = (rootIdx - tpl.baseRoot + 12) % 12;
      const frets = tpl.offsets.map(o => (o === null ? null : o + shift));
      return { id: tpl.id, label: tpl.label, frets, fingers: tpl.fingers };
    });
  }

  function getActiveVoicing() {
    if (state.chordCategory === "Triad") {
      return buildTriadVoicing(state.root, state.chordQuality === "minor", state.triadGroup, state.triadInversion);
    }
    const list = getVoicingsForCategory(state.chordCategory, state.chordQuality, state.root);
    let found = list.find(v => v.id === state.chordVoicingId);
    if (!found) {
      found = list.at(0);
      state.chordVoicingId = found.id;
    }
    return found;
  }

  function strumVoicing(voicing) {
    let step = 0;
    for (let s = 5; s >= 0; s--) {
      const f = voicing.frets[s];
      if (f !== null && f !== undefined) {
        playPluckedMidi(STRING_TUNING[s] + f, step * 0.045, 1.3);
        step++;
      }
    }
  }

  const FLAT_NOTES = Array.of("C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B");

  function getMarkerText(sIdx, fret, fingerStr) {
    const midi = STRING_TUNING[sIdx] + fret;
    const pc = midi % 12;
    const degIdx = (pc - state.root + 12) % 12;
    if (state.labelMode === "fingers" && fingerStr) return fingerStr;
    if (state.labelMode === "deg") return DEGREE_NAMES[degIdx];
    return state.accidentalMode === "flat" ? FLAT_NOTES[pc] : NOTES[pc];
  }

  function getProgressionSteps() {
    const template = PROGRESSIONS[state.progName] || PROGRESSIONS["I - IV - V (Classic Rock / Blues)"];
    const keyAnchorFret = (state.root + 7) % 12 || 5;
    const shapeIdxMap = { C: 0, A: 1, G: 2, E: 3, D: 4 };

    return template.map((item, idx) => {
      const chordRoot = (state.root + item.offset) % 12;
      const rootName = NOTES[chordRoot];
      const chordName = `${rootName}${item.minor ? "m" : ""}`;
      let voicing;

      if (state.progStyle === "triads") {
        const gNum = state.progTriadGroup === "all" ? ((idx % 4) + 1) : Number(state.progTriadGroup);
        voicing = buildTriadVoicing(chordRoot, item.minor, gNum, item.triadInv);
      } else if (state.progStyle === "open") {
        const openPool = OPEN_SHAPES[item.minor ? "minor" : "major"] || {};
        if (openPool[rootName]) {
          voicing = openPool[rootName].at(0);
        } else {
          const pool = item.minor ? CAGED_SHAPES.minor : CAGED_SHAPES.major;
          const tpl = pool.at(3);
          const shift = (chordRoot - tpl.baseRoot + 12) % 12;
          voicing = {
            label: `${chordName} (${tpl.label})`,
            frets: tpl.offsets.map(o => (o === null ? null : o + shift)),
            fingers: tpl.fingers
          };
        }
      } else if (state.progStyle === "caged_zone") {
        const pool = item.minor ? CAGED_SHAPES.minor : CAGED_SHAPES.major;
        let best = null;
        let bestDist = 999;
        pool.forEach(tpl => {
          let shift = (chordRoot - tpl.baseRoot + 12) % 12;
          if (shift === 0) shift = 12;
          const fretted = tpl.offsets.filter(o => o !== null).map(o => o + shift);
          const avgFret = fretted.reduce((a, b) => a + b, 0) / fretted.length;
          const dist = Math.abs(avgFret - keyAnchorFret);
          if (dist < bestDist) {
            bestDist = dist;
            best = {
              label: `${chordName} (${tpl.label})`,
              frets: tpl.offsets.map(o => (o === null ? null : o + shift)),
              fingers: tpl.fingers
            };
          }
        });
        voicing = best;
      } else {
        const pool = item.minor ? CAGED_SHAPES.minor : CAGED_SHAPES.major;
        const tplIdx = shapeIdxMap[state.progCagedShape] ?? 3;
        const tpl = pool.at(tplIdx);
        let shift = (chordRoot - tpl.baseRoot + 12) % 12;
        if (shift === 0) shift = 12;
        voicing = {
          label: `${chordName} (${tpl.label})`,
          frets: tpl.offsets.map(o => (o === null ? null : o + shift)),
          fingers: tpl.fingers
        };
      }
      return { roman: item.roman, chordName, chordRoot, voicing };
    });
  }

  function buildArpeggioZoneSteps() {
    // Master CAGED closed-position anchors & full 5-fret Diatonic spans (for C = 0)
    // Chords & Pentatonic are strict subsets of these exact string/fret positions
    const formSpecs = {
      C: { anchorStr: 4, anchorFinger: "4", baseRootFret: 3, minOffset: -3, maxOffset: 1 },
      A: { anchorStr: 4, anchorFinger: "2", baseRootFret: 3, minOffset: -1, maxOffset: 3 },
      G: { anchorStr: 5, anchorFinger: "4", baseRootFret: 8, minOffset: -4, maxOffset: 0 },
      E: { anchorStr: 5, anchorFinger: "2", baseRootFret: 8, minOffset: -1, maxOffset: 3 },
      D: { anchorStr: 3, anchorFinger: "2", baseRootFret: 10, minOffset: -1, maxOffset: 3 }
    };

    const spec = formSpecs[state.arpForm] || formSpecs.C;
    let anchorFret = (spec.baseRootFret + state.root) % 12;
    // Closed-position rule: never allow minFret <= 0 (open strings); shift +12 frets up
    while (anchorFret + spec.minOffset < 1) anchorFret += 12;

    const minFret = anchorFret + spec.minOffset;
    const maxFret = anchorFret + spec.maxOffset;

    const famKey = state.arpFamily === "Chords" ? "Triad" : state.arpFamily === "Diatonic" ? "Basic" : "Pentatonic";
    const famList = SCALES[famKey] || SCALES.Triad;
    const pat = famList.find(x => x.id === state.arpPatternId) || famList.at(0);
    const allowedPcs = new Set(pat.intervals.map(iv => (state.root + iv) % 12));

    // Collect notes inside the master CAGED zone ordered low-to-high pitch (preferring higher strings for unison pitches)
    const noteMap = new Map();
    for (let s = 5; s >= 0; s--) {
      for (let f = minFret; f <= maxFret; f++) {
        const midi = STRING_TUNING[s] + f;
        const pc = midi % 12;
        if (allowedPcs.has(pc)) {
          let finger = "";
          if (s === spec.anchorStr && f === anchorFret) {
            finger = spec.anchorFinger;
          } else {
            const rel = f - minFret + 1;
            finger = String(Math.min(4, Math.max(1, rel)));
          }
          noteMap.set(midi, { s, fret: f, midi, isRoot: pc === state.root, finger });
        }
      }
    }
    const zoneNotes = Array.from(noteMap.values()).sort((a, b) => a.midi - b.midi);

    if (!zoneNotes.length) return new Array();

    let anchorIdx = zoneNotes.findIndex(n => n.s === spec.anchorStr && n.fret === anchorFret);
    if (anchorIdx < 0) anchorIdx = zoneNotes.findIndex(n => n.isRoot);
    if (anchorIdx < 0) anchorIdx = 0;

    // Full-zone sweep: Anchor -> String 1 (top) -> String 6 (bottom) -> back to Anchor
    const upToTop = zoneNotes.slice(anchorIdx);
    const topToBottom = zoneNotes.slice(0, zoneNotes.length - 1).reverse();
    const bottomToAnchor = zoneNotes.slice(1, anchorIdx + 1);
    let ordered = upToTop.concat(topToBottom, bottomToAnchor);

    if (state.arpDirection === "desc") {
      ordered = ordered.slice().reverse();
    }

    const ghostMarkers = zoneNotes.map(n => ({
      s: n.s,
      fret: n.fret,
      isRoot: n.isRoot,
      ghost: true,
      text: getMarkerText(n.s, n.fret, n.finger)
    }));

    const noteSteps = ordered.map(n => {
      const frets = [null, null, null, null, null, null];
      frets[n.s] = n.fret;
      const activeMarker = {
        s: n.s,
        fret: n.fret,
        isRoot: n.isRoot,
        ghost: false,
        text: getMarkerText(n.s, n.fret, n.finger)
      };
      const markers = ghostMarkers.filter(g => !(g.s === n.s && g.fret === n.fret)).concat(Array.of(activeMarker));
      const labelTxt = getMarkerText(n.s, n.fret, n.finger);
      return {
        pillLabel: `${labelTxt} (S${n.s + 1})`,
        markers,
        voicing: { frets },
        beatMult: 1
      };
    });

    if (state.arpLoopMode === "1") {
      const isMinPat = pat.id.includes("min") || pat.id.includes("m7") || pat.id === "aeolian" || pat.id === "dorian" || pat.id === "phrygian" || pat.id === "harmonic_min" || pat.id === "blues";
      const chordPool = isMinPat ? CAGED_SHAPES.minor : CAGED_SHAPES.major;
      const formIdx = { C: 0, A: 1, G: 2, E: 3, D: 4 }[state.arpForm] ?? 0;
      const tpl = chordPool.at(formIdx);
      let shift = (state.root - tpl.baseRoot + 12) % 12;
      while (shift === 0 || tpl.offsets.some(o => o !== null && o + shift < 1)) shift += 12;

      const chordFrets = tpl.offsets.map(o => (o === null ? null : o + shift));
      const fullChordMarkers = new Array();
      for (let s = 0; s < 6; s++) {
        const f = chordFrets[s];
        if (f === null || f === undefined) {
          fullChordMarkers.push({ s, fret: null, muted: true });
        } else {
          const pc = (STRING_TUNING[s] + f) % 12;
          fullChordMarkers.push({ s, fret: f, isRoot: pc === state.root, ghost: false, text: getMarkerText(s, f, tpl.fingers[s]) });
        }
      }

      const startStrumStep = {
        pillLabel: "Chord Strum",
        markers: fullChordMarkers,
        voicing: { frets: chordFrets },
        beatMult: 2
      };
      const endStrumStep = {
        pillLabel: "Chord Strum",
        markers: fullChordMarkers,
        voicing: { frets: chordFrets },
        beatMult: 1,
        preDelayMult: 2
      };
      return Array.of(startStrumStep).concat(noteSteps, Array.of(endStrumStep));
    }

    return noteSteps;
  }

  function getPracticeSteps() {
    if (state.practiceCategory === "arpeggios") {
      return buildArpeggioZoneSteps();
    }
    if (state.practiceCategory === "progressions") {
      return getProgressionSteps().map(item => {
        const markers = new Array();
        for (let s = 0; s < 6; s++) {
          const f = item.voicing.frets[s];
          if (f === null || f === undefined) {
            markers.push({ s, fret: null, muted: true });
          } else {
            const pc = (STRING_TUNING[s] + f) % 12;
            markers.push({ s, fret: f, isRoot: pc === item.chordRoot, text: getMarkerText(s, f, item.voicing.fingers ? item.voicing.fingers[s] : "") });
          }
        }
        return { pillLabel: `${item.roman} : ${item.chordName}`, markers, voicing: item.voicing };
      });
    }

    const steps = new Array();
        const groups = state.runGroup === "all" ? Array.of(1, 2, 3, 4) : Array.of(Number(state.runGroup));
    const isMinor = state.runQuality === "minor";

    if (state.runType === "triads_form") {
      const invLabels = ["Root", "1st Inv", "2nd Inv", "1st Inv", "Root"];
      groups.forEach(g => {
        Array.of(0, 1, 2, 1, 0).forEach((inv, idx) => {
          const v = buildTriadVoicing(state.root, isMinor, g, inv);
          const markers = v.frets.map((f, s) =>
            f === null ? { s, fret: null, muted: true } : { s, fret: f, isRoot: (STRING_TUNING[s] + f) % 12 === state.root, text: getMarkerText(s, f, v.fingers[s]) }
          );
          steps.push({ pillLabel: `G${g} ${invLabels[idx]}`, markers, voicing: v });
        });
      });
    } else if (state.runType === "caged_walk") {
      const pool = isMinor ? CAGED_SHAPES.minor : CAGED_SHAPES.major;
      pool.forEach(tpl => {
        const shift = (state.root - tpl.baseRoot + 12) % 12;
        const frets = tpl.offsets.map(o => (o === null ? null : o + shift));
        const markers = frets.map((f, s) =>
          f === null ? { s, fret: null, muted: true } : { s, fret: f, isRoot: (STRING_TUNING[s] + f) % 12 === state.root, text: getMarkerText(s, f, tpl.fingers[s]) }
        );
        steps.push({ pillLabel: tpl.label, markers, voicing: { frets } });
      });
    } else if (state.runType === "octave_sprint") {
      for (let s = 5; s >= 0; s--) {
        for (let f = 0; f <= 16; f++) {
          if ((STRING_TUNING[s] + f) % 12 === state.root) {
            const frets = [null, null, null, null, null, null];
            frets[s] = f;
            steps.push({ pillLabel: `S${s + 1} F${f}`, markers: Array.of({ s, fret: f, isRoot: true, text: getMarkerText(s, f, "") }), voicing: { frets } });
          }
        }
      }
    }
    return steps;
  }

  function collectMarkers() {
    const markers = new Array();
    if (state.mode === "chords") {
      const v = getActiveVoicing();
      for (let s = 0; s < 6; s++) {
        const f = v.frets[s];
        if (f === null || f === undefined) {
          markers.push({ s, fret: null, muted: true });
        } else {
          const pc = (STRING_TUNING[s] + f) % 12;
          markers.push({ s, fret: f, isRoot: pc === state.root, text: getMarkerText(s, f, v.fingers ? v.fingers[s] : "") });
        }
      }
    } else if (state.mode === "scales") {
      const fam = SCALES[state.scaleFamily] || SCALES.Basic;
      const sc = fam.find(x => x.id === state.scaleId) || fam.at(0);
      const allowedPcs = new Set(sc.intervals.map(iv => (state.root + iv) % 12));
      for (let s = 0; s < 6; s++) {
        for (let f = 0; f <= 15; f++) {
          const pc = (STRING_TUNING[s] + f) % 12;
          if (allowedPcs.has(pc)) markers.push({ s, fret: f, isRoot: pc === state.root, text: getMarkerText(s, f, "") });
        }
      }
    } else if (state.mode === "notes") {
      for (let s = 0; s < 6; s++) {
        for (let f = 0; f <= 15; f++) {
          const pc = (STRING_TUNING[s] + f) % 12;
          const deg = (pc - state.root + 12) % 12;
          if (state.selectedDegrees.has(deg)) markers.push({ s, fret: f, isRoot: deg === 0, text: getMarkerText(s, f, "") });
        }
      }
    
    } else if (state.mode === "quiz" && state.quizQuestion) {
      return state.quizQuestion.markers || new Array();

    } else if (state.mode === "play") {
      const steps = getPracticeSteps();
      if (!steps.length) return new Array();
      return steps[state.practiceStep % steps.length].markers;
    }

    return markers;
  }

  function getCagedWindow(rootIdx, formLetter) {
    const formSpecs = {
      C: { baseRootFret: 3, minOffset: -3, maxOffset: 1 },
      A: { baseRootFret: 3, minOffset: -1, maxOffset: 3 },
      G: { baseRootFret: 8, minOffset: -4, maxOffset: 0 },
      E: { baseRootFret: 8, minOffset: -1, maxOffset: 3 },
      D: { baseRootFret: 10, minOffset: -1, maxOffset: 3 }
    };
    const spec = formSpecs[formLetter] || formSpecs.C;
    let anchorFret = (spec.baseRootFret + rootIdx) % 12;
    while (anchorFret + spec.minOffset < 1) anchorFret += 12;

    const startFret = anchorFret + spec.minOffset;
    const endFret = Math.min(16, anchorFret + spec.maxOffset);
    return { startFret, endFret, label: `${formLetter}-Form Zone` };
  }

  function renderHorizontalNeck(markers) {
    const numFrets = 16, leftPad = 68, rightPad = 18, topPad = 18, bottomPad = 32;
    const stringGap = 23, fretWidth = 48;
    const gridW = numFrets * fretWidth, gridH = 5 * stringGap;
    const totalW = leftPad + gridW + rightPad, totalH = topPad + gridH + bottomPad;

    let svg = `<svg class="mt-svg-neck" viewBox="0 0 ${totalW} ${totalH}">`;
    svg += `<rect x="${leftPad + 11 * fretWidth}" y="${topPad}" width="${fretWidth}" height="${gridH}" fill="#d8dde4" />`;

    // Optional CAGED Section Highlight Zone
    if (state.showSections && (state.mode === "scales" || (state.mode === "chords" && state.chordCategory === "CAGED"))) {
      let activeForm = state.cagedSection;
      if (state.mode === "chords" && state.chordCategory === "CAGED") {
        const m = state.chordVoicingId.match(/caged_([caged])/i);
        if (m) activeForm = m[1].toUpperCase();
      }
      const win = getCagedWindow(state.root, activeForm);
      const sx = leftPad + (win.startFret - 1) * fretWidth;
      const sw = (win.endFret - win.startFret + 1) * fretWidth;
      svg += `<rect x="${sx}" y="${topPad - 4}" width="${sw}" height="${gridH + 8}" rx="6" fill="rgba(30, 86, 217, 0.10)" stroke="#1e56d9" stroke-width="1.5" stroke-dasharray="4 3" />`;
      svg += `<text x="${sx + sw / 2}" y="${topPad - 7}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e56d9">${win.label}</text>`;
    }

    // Optional Quiz Fret Range Highlight Zone
    if (state.mode === "quiz" && (state.quizType === "find_note" || state.quizType === "strike_note") && state.quizFretMode === "range") {
      const fMin = Math.min(state.quizFretMin, state.quizFretMax);
      const fMax = Math.max(state.quizFretMin, state.quizFretMax);
      const sx = fMin === 0 ? leftPad - 32 : leftPad + (fMin - 1) * fretWidth;
      const ex = fMax === 0 ? leftPad : leftPad + fMax * fretWidth;
      svg += `<rect x="${sx}" y="${topPad - 4}" width="${ex - sx}" height="${gridH + 8}" rx="6" fill="rgba(30, 86, 217, 0.08)" stroke="#1e56d9" stroke-width="1.5" stroke-dasharray="4 3" />`;
      svg += `<text x="${(sx + ex) / 2}" y="${topPad - 7}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e56d9">Frets ${fMin}–${fMax}</text>`;
    }

    Array.of(3, 5, 7, 9, 15).forEach(fn => {
      svg += `<circle cx="${leftPad + (fn - 0.5) * fretWidth}" cy="${topPad + gridH / 2}" r="4.5" fill="#c2c8d1" />`;
    });
    const f12Cx = leftPad + 11.5 * fretWidth;
    svg += `<circle cx="${f12Cx}" cy="${topPad + stringGap * 1.5}" r="4.5" fill="#7c8594" />`;
    svg += `<circle cx="${f12Cx}" cy="${topPad + stringGap * 3.5}" r="4.5" fill="#7c8594" />`;

    const labeledFrets = Array.of(1, 3, 5, 7, 9, 12, 15);
    for (let f = 0; f <= numFrets; f++) {
      const x = leftPad + f * fretWidth;
      const isNut = f === 0;
      svg += `<line x1="${x}" y1="${topPad}" x2="${x}" y2="${topPad + gridH}" stroke="${isNut ? "#18202c" : "#cbd2dc"}" stroke-width="${isNut ? 4.5 : 1.5}" />`;
      if (labeledFrets.includes(f)) {
        const numX = leftPad + (f - 0.5) * fretWidth;
        svg += `<text x="${numX}" y="${topPad + gridH + 24}" text-anchor="middle" font-size="12" font-weight="${f === 12 ? "700" : "600"}" fill="${f === 12 ? "#18202c" : "#5c6675"}">${f}</text>`;
      }
    }

    for (let s = 0; s < 6; s++) {
      const y = topPad + s * stringGap;
      svg += `<line x1="${leftPad}" y1="${y}" x2="${leftPad + gridW}" y2="${y}" stroke="#7b8494" stroke-width="${1.1 + s * 0.25}" />`;
      svg += `<text x="16" y="${y + 4}" text-anchor="middle" font-size="12.5" font-weight="600" fill="#475467">${STRING_LABELS[s]}</text>`;
    }

    if (state.mode === "quiz" && state.quizType === "strike_note") {
      for (let s = 0; s < 6; s++) {
        for (let f = 0; f <= numFrets; f++) {
          const cx = f === 0 ? leftPad - 18 : leftPad + (f - 0.5) * fretWidth;
          const cy = topPad + s * stringGap;
          svg += `<circle cx="${cx}" cy="${cy}" r="13" fill="transparent" style="cursor:pointer" data-hit-s="${s}" data-hit-f="${f}" />`;
        }
      }
    }

    markers.forEach(m => {
      const cy = topPad + m.s * stringGap;
      if (m.muted) {
        svg += `<text x="${leftPad - 18}" y="${cy + 4}" text-anchor="middle" font-size="12" font-weight="700" fill="#18202c">×</text>`;
        return;
      }
      const cx = m.fret === 0 ? leftPad - 18 : leftPad + (m.fret - 0.5) * fretWidth;
      const fillCol = m.ghost
        ? (m.isRoot ? "#f4b99d" : "#9db6f0")
        : (m.isRoot ? "#d9581e" : "#1e56d9");
      const textCol = m.ghost ? "#18202c" : "#ffffff";
      svg += `<circle cx="${cx}" cy="${cy}" r="10.8" fill="${fillCol}" />`;
      svg += `<text x="${cx}" y="${cy + 3.8}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${textCol}">${m.text || ""}</text>`;
    });

    svg += `</svg>`;
    return svg;
  }

  function renderVerticalBox(markers) {
    const fretted = markers.filter(m => !m.muted && m.fret > 0).map(m => m.fret);
    const minFret = fretted.length ? Math.min(...fretted) : 1;
    const maxFret = fretted.length ? Math.max(...fretted) : 4;
    const baseFret = maxFret <= 4 ? 1 : minFret;

    const leftPad = 34, topPad = 56, stringGap = 22, fretGap = 28;
    const gridW = 5 * stringGap, gridH = 4 * fretGap;
    const totalW = leftPad + gridW + 22, totalH = topPad + gridH + 18;

    let svg = `<svg class="mt-svg-box" width="${totalW}" height="${totalH}" viewBox="0 0 ${totalW} ${totalH}">`;

    if (baseFret > 1) {
      svg += `<text x="${leftPad - 10}" y="${topPad + fretGap * 0.65}" text-anchor="end" font-size="12" font-weight="700" fill="#475467">${baseFret}fr</text>`;
    }

    for (let f = 0; f <= 4; f++) {
      const y = topPad + f * fretGap;
      const isNut = f === 0 && baseFret === 1;
      svg += `<line x1="${leftPad}" y1="${y}" x2="${leftPad + gridW}" y2="${y}" stroke="${isNut ? "#18202c" : "#cbd2dc"}" stroke-width="${isNut ? 4.5 : 1.5}" />`;
    }

    for (let s = 0; s < 6; s++) {
      const x = leftPad + (5 - s) * stringGap;
      svg += `<text x="${x}" y="13" text-anchor="middle" font-size="11" font-weight="600" fill="#5c6675">${s + 1}</text>`;
      svg += `<text x="${x}" y="29" text-anchor="middle" font-size="12.5" font-weight="700" fill="#475467">${STRING_LABELS[s]}</text>`;
      svg += `<line x1="${x}" y1="${topPad}" x2="${x}" y2="${topPad + gridH}" stroke="#7b8494" stroke-width="1.4" />`;
    }

    markers.forEach(m => {
      const cx = leftPad + (5 - m.s) * stringGap;
      if (m.muted) {
        svg += `<text x="${cx}" y="${topPad - 10}" text-anchor="middle" font-size="12" font-weight="700" fill="#18202c">×</text>`;
        return;
      }
      if (m.fret === 0) {
        svg += `<circle cx="${cx}" cy="${topPad - 13}" r="9.5" fill="${m.isRoot ? "#d9581e" : "#1e56d9"}" />`;
        svg += `<text x="${cx}" y="${topPad - 9.5}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">${m.text || ""}</text>`;
        return;
      }
      const relFret = m.fret - baseFret + 1;
      if (relFret >= 1 && relFret <= 4) {
        const cy = topPad + (relFret - 0.5) * fretGap;
        svg += `<circle cx="${cx}" cy="${cy}" r="11" fill="${m.isRoot ? "#d9581e" : "#1e56d9"}" />`;
        svg += `<text x="${cx}" y="${cy + 3.8}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">${m.text || ""}</text>`;
      }
    });

    svg += `</svg>`;
    return svg;
  }

  return { state, getVoicingsForCategory, getActiveVoicing, strumVoicing, getProgressionSteps, getPracticeSteps, collectMarkers, renderHorizontalNeck, renderVerticalBox };
})();

(() => {
  const { NOTES, STRING_TUNING, STRING_LABELS, DEGREE_NAMES, CAGED_SHAPES, SCALES, PROGRESSIONS } = window.MusicTrainerCore;
  const { buildTriadVoicing, playPluckedMidi, playFeedbackTone, playMetronomeClick } = window.MusicTrainerAudio;
  const { state, getVoicingsForCategory, getActiveVoicing, strumVoicing, getPracticeSteps, collectMarkers, renderHorizontalNeck, renderVerticalBox } = window.MusicTrainerBoard;

  let speechRec = null;

  function stopQuizTimer() {
    if (state.quizTimerId) {
      clearInterval(state.quizTimerId);
      state.quizTimerId = null;
    }
  }

  function startQuizCountdown() {
    stopQuizTimer();
    state.quizTimeLeft = state.quizIntervalSec;
    state.quizQuestionStart = performance.now();
    if (!state.quizTimerActive) return;

    state.quizTimerId = setInterval(() => {
      state.quizTimeLeft = Math.max(0, +(state.quizTimeLeft - 0.1).toFixed(1));
      const badge = document.getElementById("quiz-timer-badge");
      if (badge) badge.textContent = `${state.quizTimeLeft.toFixed(1)}s`;
      if (state.quizTimeLeft <= 0) {
        stopQuizTimer();
        state.quizScore.total++;
        state.quizTotalTimeMs += state.quizIntervalSec * 1000;
        state.quizTimedCount++;
        playFeedbackTone(false);
        state.quizFeedback = { pass: false, msg: `Time expired — Answer was ${state.quizQuestion.displayAnswer}` };
        renderAll();
        setTimeout(() => {
          if (state.mode === "quiz") {
            generateQuizQuestion();
            renderAll();
          }
        }, 900);
      }
    }, 100);
  }

  let voiceDebounceTimer = null;
  let lastHeardText = "";

  function normalizeSpokenNote(raw) {
    let s = raw.toLowerCase().trim()
      .replace(/[-_]/g, " ")
      .replace(/\bnatural\b/g, " ")
      .replace(/\b(see|sea)\b/g, "c")
      .replace(/\b(be|bee)\b/g, "b")
      .replace(/\b(gee)\b/g, "g")
      .replace(/\b(dee)\b/g, "d")
      .replace(/\b(eff)\b/g, "f")
      .replace(/\b(eh|hey)\b/g, "a")
      .replace(/\bsharp\b/g, "#")
      .replace(/\bflat\b/g, "b")
      .replace(/\s+#/g, "#")
      .replace(/\s+b\b/g, "b");

    const flatMap = {
      cb: "B", db: "C#", eb: "D#", fb: "E", gb: "F#", ab: "G#", bb: "A#",
      "e#": "F", "b#": "C"
    };
    Object.keys(flatMap).forEach(fl => {
      s = s.replace(new RegExp(`(^|\\s)${fl}(?=\\s|$)`, "g"), `$1${flatMap[fl]}`);
    });
    return s;
  }

  function extractNoteTokens(normStr) {
    const found = new Array();
    const sharps = Array.of("C#", "D#", "F#", "G#", "A#");
    const naturals = Array.of("A", "B", "C", "D", "E", "F", "G");
    const words = normStr.split(/\s+/);

    words.forEach(w => {
      const up = w.toUpperCase();
      if (sharps.includes(up)) found.push(up);
      else if (naturals.includes(up)) found.push(up);
    });
    return found;
  }

  function parseSpokenQuizInput(transcript) {
    lastHeardText = transcript.trim();
    const heardEl = document.getElementById("quiz-heard-badge");
    if (heardEl) heardEl.textContent = `Heard: "${lastHeardText}"`;

    const clean = transcript.toLowerCase().trim()
      .replace(/first/g, "1st")
      .replace(/second/g, "2nd");
    const normalized = normalizeSpokenNote(clean);

    if (state.quizType === "find_note") {
      const tokens = extractNoteTokens(normalized);
      if (tokens.length) handleQuizAnswer(tokens.at(0));
      return;
    }

    if (state.quizType === "name_caged") {
      const isMinorSpoken = /\b(minor|min)\b/.test(normalized);
      const tokens = extractNoteTokens(normalized);
      const validShapes = Array.of("C", "A", "G", "E", "D");

      // Check explicit minor tokens like "cm", "am" first
      const explicitMin = normalized.match(/\b(cm|am|gm|em|dm)\b/i);
      let foundShape = explicitMin ? explicitMin[1][0].toUpperCase() + "m" : null;

      if (!foundShape && tokens.length && validShapes.includes(tokens.at(0))) {
        foundShape = isMinorSpoken ? `${tokens.at(0)}m` : tokens.at(0);
      }

      const isAdvanced = state.quizLevel >= 3;
      if (!isAdvanced && foundShape) {
        handleQuizAnswer(foundShape);
      } else if (isAdvanced) {
        if (foundShape) handleAdvancedPick("shape", foundShape);
        const rootToken = tokens.length > 1 ? tokens.at(1) : (!foundShape && tokens.length === 1 ? tokens.at(0) : null);
        if (rootToken) handleAdvancedPick("root", rootToken);
      }
      return;
    }

    if (state.quizType === "name_triad") {
      const isMin = /\b(minor|min)\b/.test(normalized);
      const qual = isMin ? "min" : "Maj";
      let inv = null;
      if (normalized.includes("root")) inv = `Root ${qual}`;
      else if (normalized.includes("1st") || normalized.includes("one")) inv = `1st ${qual}`;
      else if (normalized.includes("2nd") || normalized.includes("two")) inv = `2nd ${qual}`;

      const isAdvanced = state.quizLevel >= 3;
      if (!isAdvanced && inv) {
        handleQuizAnswer(inv);
      } else if (isAdvanced) {
        if (inv) handleAdvancedPick("shape", inv);
        const tokens = extractNoteTokens(normalized);
        if (tokens.length) handleAdvancedPick("root", tokens.at(tokens.length - 1));
      }
    }
  }

  function toggleVoiceRecognition() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      state.quizFeedback = { pass: false, msg: "Voice recognition is not supported in this browser." };
      renderControls();
      return;
    }
    if (state.quizVoiceActive) {
      state.quizVoiceActive = false;
      lastHeardText = "";
      if (voiceDebounceTimer) clearTimeout(voiceDebounceTimer);
      if (speechRec) {
        try { speechRec.abort(); } catch (_) {}
        speechRec = null;
      }
      renderControls();
      return;
    }
    state.quizVoiceActive = true;
    lastHeardText = "";

    const startListener = () => {
      if (!state.quizVoiceActive || state.mode !== "quiz") return;
      const rec = new SpeechRec();
      speechRec = rec;
      rec.continuous = false;
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      rec.lang = "en-US";

      rec.onresult = ev => {
        if (!state.quizVoiceActive || state.mode !== "quiz") return;
        const last = ev.results[ev.results.length - 1];
        if (!last || !last[0]) return;
        const transcript = last[0].transcript;

        const heardEl = document.getElementById("quiz-heard-badge");
        if (heardEl) heardEl.textContent = `Heard: "${transcript.trim()}"`;

        if (voiceDebounceTimer) clearTimeout(voiceDebounceTimer);
        if (last.isFinal) {
          parseSpokenQuizInput(transcript);
        } else {
          voiceDebounceTimer = setTimeout(() => {
            if (state.quizVoiceActive && state.mode === "quiz") {
              parseSpokenQuizInput(transcript);
            }
          }, 400);
        }
      };

      rec.onerror = ev => {
        if (ev.error === "no-speech" || ev.error === "aborted") return;
        state.quizVoiceActive = false;
        speechRec = null;
        state.quizFeedback = { pass: false, msg: `Voice error: ${ev.error}` };
        renderControls();
      };

      rec.onend = () => {
        if (state.quizVoiceActive && state.mode === "quiz" && speechRec === rec) {
          setTimeout(startListener, 120);
        }
      };

      try {
        rec.start();
      } catch (err) {
        state.quizVoiceActive = false;
        state.quizFeedback = { pass: false, msg: `Mic start failed: ${err.message}` };
        renderControls();
      }
    };

    renderControls();
    startListener();
  }

  function generateQuizQuestion() {
    state.quizFeedback = null;
    state.quizPickedShape = null;
    state.quizPickedRoot = null;
    const randInt = n => Math.floor(Math.random() * n);

    const fMin = state.quizFretMode === "range" ? Math.max(0, Math.min(16, Math.min(state.quizFretMin, state.quizFretMax))) : 0;
    const fMax = state.quizFretMode === "range" ? Math.max(0, Math.min(16, Math.max(state.quizFretMin, state.quizFretMax))) : 16;

    if (state.quizType === "find_note") {
      const s = randInt(6);
      const fret = fMin + randInt(fMax - fMin + 1);
      const ans = NOTES[(STRING_TUNING[s] + fret) % 12];
      state.quizQuestion = {
        prompt: `Identify the highlighted note on String ${s + 1} (${STRING_LABELS[s]}), Fret ${fret}:`,
        answerShape: ans,
        answerRoot: ans,
        displayAnswer: ans,
        shapeOptions: NOTES,
        markers: Array.of({ s, fret, isRoot: true, text: "?" })
      };
    } else if (state.quizType === "strike_note") {
      const s = randInt(6);
      const fret = fMin + randInt(fMax - fMin + 1);
      const targetPc = (STRING_TUNING[s] + fret) % 12;
      const strDisplay = s === 0 ? "e (1st)" : s === 5 ? "E (6th)" : STRING_LABELS[s];
      const rangeTag = state.quizFretMode === "range" ? ` (Frets ${fMin}–${fMax})` : "";
      state.quizQuestion = {
        prompt: `<span style="color:var(--mt-muted);font-weight:500;">Click <strong style="color:var(--mt-text);font-weight:700;">${NOTES[targetPc]}</strong> on string <strong style="color:var(--mt-text);font-weight:700;">${strDisplay}</strong>${rangeTag}</span>`,
        targetS: s,
        targetPc,
        displayAnswer: `${NOTES[targetPc]} on string ${strDisplay}`,
        markers: new Array()
      };
    } else if (state.quizType === "name_caged") {
      const isMinor = state.quizQuality === "both" ? randInt(2) === 1 : state.quizQuality === "minor";
      const pool = CAGED_SHAPES[isMinor ? "minor" : "major"];
      const pick = pool[randInt(pool.length)];
      const shortCode = pick.label.replace(" Shape", "");
      const r = randInt(12);
      let shift = (r - pick.baseRoot + 12) % 12;
      if (shift === 0) shift = 12;
      const showRootDot = state.quizLevel <= 3;
      const showRootText = state.quizLevel === 2;
      const isAdvanced = state.quizLevel >= 3;
      const markers = pick.offsets.map((o, s) => {
        if (o === null) return { s, fret: null, muted: true };
        const isRoot = (STRING_TUNING[s] + o + shift) % 12 === r;
        return { s, fret: o + shift, isRoot: showRootDot && isRoot, text: showRootText && isRoot ? NOTES[r] : "" };
      });
      const majOpts = Array.of("C", "A", "G", "E", "D");
      const minOpts = Array.of("Cm", "Am", "Gm", "Em", "Dm");
      const shapeOptions = state.quizQuality === "major" ? majOpts : state.quizQuality === "minor" ? minOpts : majOpts.concat(minOpts);
      state.quizQuestion = {
        prompt: isAdvanced ? "Select CAGED Shape AND Root Note:" : "Select CAGED Shape:",
        answerShape: shortCode,
        answerRoot: NOTES[r],
        displayAnswer: isAdvanced ? `${shortCode} (Root: ${NOTES[r]})` : shortCode,
        shapeOptions,
        markers
      };
    } else if (state.quizType === "name_triad") {
      const isMinor = state.quizQuality === "both" ? randInt(2) === 1 : state.quizQuality === "minor";
      const g = state.quizTriadGroup === "all" ? randInt(4) + 1 : Number(state.quizTriadGroup);
      const inv = randInt(3);
      const r = randInt(12);
      const voicing = buildTriadVoicing(r, isMinor, g, inv);
      const invCodes = Array.of("Root", "1st", "2nd");
      const shortCode = `${invCodes[inv]} ${isMinor ? "min" : "Maj"}`;
      const showRootDot = state.quizLevel <= 3;
      const showRootText = state.quizLevel === 2;
      const isAdvanced = state.quizLevel >= 3;
      const markers = voicing.frets.map((f, s) => {
        if (f === null) return { s, fret: null, muted: true };
        const isRoot = (STRING_TUNING[s] + f) % 12 === r;
        return { s, fret: f, isRoot: showRootDot && isRoot, text: showRootText && isRoot ? NOTES[r] : "" };
      });
      const majOpts = Array.of("Root Maj", "1st Maj", "2nd Maj");
      const minOpts = Array.of("Root min", "1st min", "2nd min");
      const shapeOptions = state.quizQuality === "major" ? majOpts : state.quizQuality === "minor" ? minOpts : majOpts.concat(minOpts);
      state.quizQuestion = {
        prompt: isAdvanced ? "Select Triad Inversion AND Root Note:" : "Select Triad Inversion:",
        answerShape: shortCode,
        answerRoot: NOTES[r],
        displayAnswer: isAdvanced ? `${shortCode} (Root: ${NOTES[r]})` : shortCode,
        shapeOptions,
        markers
      };
    }
    startQuizCountdown();
  }

  function finalizeQuizResult(isCorrect, customFailMsg) {
    stopQuizTimer();
    state.quizScore.total++;
    if (isCorrect) state.quizScore.pass++;
    if (state.quizTimerActive && state.quizQuestionStart > 0) {
      state.quizTotalTimeMs += (performance.now() - state.quizQuestionStart);
      state.quizTimedCount++;
    }
    playFeedbackTone(isCorrect);
    state.quizFeedback = {
      pass: isCorrect,
      msg: isCorrect ? `Correct! (${state.quizQuestion.displayAnswer})` : (customFailMsg || `Incorrect — Answer was ${state.quizQuestion.displayAnswer}`)
    };
    renderAll();
    if (isCorrect) {
      setTimeout(() => {
        if (state.mode === "quiz") {
          generateQuizQuestion();
          renderAll();
        }
      }, 900);
    }
  }

  function handleQuizAnswer(choice) {
    if (!state.quizQuestion) return;
    finalizeQuizResult(choice === state.quizQuestion.answerShape);
  }

  function handleAdvancedPick(kind, val) {
    if (!state.quizQuestion) return;
    if (kind === "shape") state.quizPickedShape = val;
    if (kind === "root") state.quizPickedRoot = val;
    if (state.quizPickedShape && state.quizPickedRoot) {
      const ok = state.quizPickedShape === state.quizQuestion.answerShape && state.quizPickedRoot === state.quizQuestion.answerRoot;
      finalizeQuizResult(ok);
    } else {
      renderControls();
    }
  }

  function stopMetronome() {
    if (state.metroTimer) {
      clearInterval(state.metroTimer);
      state.metroTimer = null;
    }
  }

  function startMetronome() {
    stopMetronome();
    if (!state.metronomeOn) return;
    state.metroBeat = 0;
    const beatTick = () => {
      if (!state.metronomeOn) return;
      playMetronomeClick(state.metroBeat % 4 === 0);
      state.metroBeat++;
    };
    beatTick();
    state.metroTimer = setInterval(beatTick, Math.round(60000 / state.bpm));
  }

  function stopPlayback() {
    state.isPlaying = false;
    if (state.playTimer) {
      clearTimeout(state.playTimer);
      state.playTimer = null;
    }
    stopMetronome();
  }

  function startPlayExercise() {
    stopPlayback();
    state.isPlaying = true;
    if (state.metronomeOn) startMetronome();
    const baseStepMs = Math.round(60000 / state.bpm / (state.practiceCategory === "arpeggios" ? state.arpSubdiv : 1));

    const scheduleStep = () => {
      if (!state.isPlaying) return;
      const steps = getPracticeSteps();
      if (!steps.length) return;

      if (state.practiceCategory === "arpeggios" && state.arpLoopMode === "1" && state.practiceStep >= steps.length) {
        stopPlayback();
        state.practiceStep = 0;
        renderAll();
        return;
      }

      const idx = state.practiceStep % steps.length;
      const current = steps[idx];
      const preDelayMs = (current.preDelayMult ? (current.preDelayMult - 1) * baseStepMs : 0);

      state.playTimer = setTimeout(() => {
        if (!state.isPlaying) return;
        renderAll();
        if (state.practiceSound && current.voicing) strumVoicing(current.voicing);
        state.practiceStep = idx + 1;
        const holdMs = baseStepMs * (current.beatMult || 1);
        state.playTimer = setTimeout(scheduleStep, holdMs);
      }, preDelayMs);
    };

    scheduleStep();
    renderControls();
  }

  function renderStage() {
    const stage = document.getElementById("mt-stage");
    const markers = collectMarkers();
    if (state.view === "box") stage.innerHTML = renderVerticalBox(markers);
    else if (state.view === "both") stage.innerHTML = renderVerticalBox(markers) + renderHorizontalNeck(markers);
    else stage.innerHTML = renderHorizontalNeck(markers);
  }

  function renderControls() {
    const container = document.getElementById("mt-controls");
    if (state.mode === "notes") {
      container.innerHTML = `
        <div class="mt-action-row" style="justify-content: space-between;">
          <div class="mt-voicing-grid">
            ${DEGREE_NAMES.map((d, idx) => `<button type="button" class="mt-voicing-pill ${state.selectedDegrees.has(idx) ? "active" : ""}" data-deg="${idx}">${d}</button>`).join("")}
          </div>
          <div class="mt-action-row">
            <button type="button" class="mt-btn" id="deg-naturals">Naturals</button>
            <button type="button" class="mt-btn" id="deg-sharps">Sharps</button>
            <button type="button" class="mt-btn" id="deg-flats">Flats</button>
            <button type="button" class="mt-btn" id="deg-all">All</button>
            <button type="button" class="mt-btn" id="deg-clear">Clear</button>
          </div>
        </div>`;
    } else if (state.mode === "chords") {
      const categories = Array.of("Open", "CAGED", "Triad", "Extended");
      const qualityToggle = `
        <div class="mt-radio-group" role="radiogroup" aria-label="Chord Quality">
          <button type="button" class="mt-radio-pill ${state.chordQuality === "major" ? "active" : ""}" data-quality="major"><span class="mt-dot"></span>Major</button>
          <button type="button" class="mt-radio-pill ${state.chordQuality === "minor" ? "active" : ""}" data-quality="minor"><span class="mt-dot"></span>Minor</button>
        </div>`;

      let subSelectorHtml = "";
      if (state.chordCategory === "Triad") {
        const groups = Array.of(
          { g: 1, label: "Group 1 (1-2-3)" },
          { g: 2, label: "Group 2 (2-3-4)" },
          { g: 3, label: "Group 3 (3-4-5)" },
          { g: 4, label: "Group 4 (4-5-6)" }
        );
        const invs = Array.of(
          { i: 0, label: "Root Position" },
          { i: 1, label: "1st Inversion" },
          { i: 2, label: "2nd Inversion" }
        );
        subSelectorHtml = `
          <div class="mt-action-row">
            <div class="mt-voicing-grid">
              ${groups.map(item => `<button type="button" class="mt-voicing-pill ${state.triadGroup === item.g ? "active" : ""}" data-triadgroup="${item.g}">${item.label}</button>`).join("")}
            </div>
          </div>
          <div class="mt-action-row">
            <div class="mt-voicing-grid">
              ${invs.map(item => `<button type="button" class="mt-voicing-pill ${state.triadInversion === item.i ? "active" : ""}" data-triadinv="${item.i}">${item.label}</button>`).join("")}
            </div>
          </div>`;
      } else {
        const voicings = getVoicingsForCategory(state.chordCategory, state.chordQuality, state.root);
        const activeV = getActiveVoicing();
        subSelectorHtml = `
          <div class="mt-voicing-grid">
            ${voicings.map(v => `<button type="button" class="mt-voicing-pill ${activeV.id === v.id ? "active" : ""}" data-voicing="${v.id}">${v.label}</button>`).join("")}
          </div>`;
      }

      container.innerHTML = `
        <div class="mt-action-row" style="justify-content: space-between;">
          <div class="mt-voicing-grid">
            ${categories.map(c => `<button type="button" class="mt-voicing-pill ${state.chordCategory === c ? "active" : ""}" data-chordcat="${c}">${c}</button>`).join("")}
          </div>
          <div class="mt-action-row">
            ${qualityToggle}
            ${state.chordCategory === "CAGED" ? `<button type="button" class="mt-voicing-pill ${state.showSections ? "active" : ""}" id="toggle-sections">Show Sections</button>` : ""}
            <button type="button" class="mt-btn" id="strum-btn">🔊 Strum</button>
          </div>
        </div>
        ${subSelectorHtml}`;

        
    } else if (state.mode === "scales") {
      const list = SCALES[state.scaleFamily] || SCALES.Basic;
      if (!list.find(x => x.id === state.scaleId)) state.scaleId = list.at(0).id;
      const forms = Array.of("C", "A", "G", "E", "D");
      container.innerHTML = `
        <div class="mt-action-row" style="justify-content: space-between;">
          <div class="mt-action-row">
            ${Array.of("Basic", "Pentatonic", "Triad").map(f => `<button type="button" class="mt-voicing-pill ${state.scaleFamily === f ? "active" : ""}" data-scalefam="${f}">${f}</button>`).join("")}
          </div>
          <div class="mt-action-row">
            <button type="button" class="mt-voicing-pill ${state.showSections ? "active" : ""}" id="toggle-sections">Show Sections</button>
            ${state.showSections ? forms.map(fm => `<button type="button" class="mt-voicing-pill ${state.cagedSection === fm ? "active" : ""}" data-cagedsec="${fm}">${fm}-Form</button>`).join("") : ""}
          </div>
        </div>
        <div class="mt-voicing-grid">
          ${list.map(sc => `<button type="button" class="mt-voicing-pill ${state.scaleId === sc.id ? "active" : ""}" data-scaleid="${sc.id}">${sc.label}</button>`).join("")}
        </div>`;

    } else if (state.mode === "quiz") {
      if (!state.quizQuestion) generateQuizQuestion();
      const drills = Array.of(
        { id: "find_note", label: "Name Notes" },
        { id: "strike_note", label: "Strike Notes" },
        { id: "name_caged", label: "CAGED Shapes" },
        { id: "name_triad", label: "Triad Shapes" }
      );
      const isShapeQuiz = state.quizType === "name_caged" || state.quizType === "name_triad";
      const isNoteQuiz = state.quizType === "find_note" || state.quizType === "strike_note";
      const fretRangeFilterHtml = isNoteQuiz ? `
        <div class="mt-action-row">
          <div class="mt-radio-group" role="radiogroup" aria-label="Fret Range">
            <button type="button" class="mt-radio-pill ${state.quizFretMode === "all" ? "active" : ""}" data-qfretmode="all"><span class="mt-dot"></span>All Frets</button>
            <button type="button" class="mt-radio-pill ${state.quizFretMode === "range" ? "active" : ""}" data-qfretmode="range"><span class="mt-dot"></span>Frets X to Y</button>
          </div>
          ${state.quizFretMode === "range" ? `
            <label class="mt-slider-wrap">From:
              <select class="mt-select" id="quiz-fret-min" style="width:auto;padding:5px 10px;">
                ${Array.from({ length: 17 }, (_, i) => `<option value="${i}" ${state.quizFretMin === i ? "selected" : ""}>${i}</option>`).join("")}
              </select>
            </label>
            <label class="mt-slider-wrap">To:
              <select class="mt-select" id="quiz-fret-max" style="width:auto;padding:5px 10px;">
                ${Array.from({ length: 17 }, (_, i) => `<option value="${i}" ${state.quizFretMax === i ? "selected" : ""}>${i}</option>`).join("")}
              </select>
            </label>` : ""}
        </div>` : "";
      const isAdvanced = isShapeQuiz && state.quizLevel >= 3;
      const avgSec = state.quizTimedCount > 0 ? (state.quizTotalTimeMs / state.quizTimedCount / 1000).toFixed(1) : "0.0";

      const shapeGridHtml = state.quizQuestion.shapeOptions ? `
        <div class="mt-voicing-grid">
          ${state.quizQuestion.shapeOptions.map(opt => {
            const isSel = isAdvanced && state.quizPickedShape === opt;
            return `<button type="button" class="mt-voicing-pill ${isSel ? "active" : ""}" data-quizopt="${opt}">${opt}</button>`;
          }).join("")}
        </div>` : "";

      const rootGridHtml = isAdvanced ? `
        <div class="mt-voicing-grid">
          ${NOTES.map(n => {
            const isSel = state.quizPickedRoot === n;
            return `<button type="button" class="mt-voicing-pill ${isSel ? "active" : ""}" data-quizroot="${n}">${n}</button>`;
          }).join("")}
        </div>` : "";

      const qualityFilterHtml = isShapeQuiz ? `
        <div class="mt-radio-group" role="radiogroup" aria-label="Quiz Quality">
          ${Array.of({ id: "major", label: "Maj" }, { id: "minor", label: "Min" }, { id: "both", label: "Both" }).map(q =>
            `<button type="button" class="mt-radio-pill ${state.quizQuality === q.id ? "active" : ""}" data-qqual="${q.id}"><span class="mt-dot"></span>${q.label}</button>`
          ).join("")}
        </div>` : "";

      const triadGroupFilterHtml = state.quizType === "name_triad" ? `
        <div class="mt-action-row">
          ${Array.of("1", "2", "3", "4", "all").map(g =>
            `<button type="button" class="mt-voicing-pill ${state.quizTriadGroup === g ? "active" : ""}" data-qtgroup="${g}">${g === "all" ? "All Groups" : "Group " + g}</button>`
          ).join("")}
        </div>` : "";

      const levelFilterHtml = isShapeQuiz ? `
        <div class="mt-radio-group" role="radiogroup" aria-label="Quiz Level">
          <span style="font-size:12.5px;font-weight:600;color:var(--mt-muted);padding:0 6px;">Level:</span>
          ${Array.of(1, 2, 3, 4).map(lvl =>
            `<button type="button" class="mt-radio-pill ${state.quizLevel === lvl ? "active" : ""}" data-qlevel="${lvl}"><span class="mt-dot"></span>${lvl}</button>`
          ).join("")}
        </div>` : "";

      const answerSectionHtml = `
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
          <div style="display:flex;flex-direction:column;gap:8px;flex:1;">
            ${shapeGridHtml}
            ${rootGridHtml}
          </div>
          <button type="button" class="mt-btn primary" id="quiz-next" style="flex-shrink:0;">Next</button>
        </div>`;

      container.innerHTML = `
        <div class="mt-status-banner ${state.quizFeedback ? (state.quizFeedback.pass ? "pass" : "fail") : ""}" style="text-align:center;">
          ${state.quizFeedback ? state.quizFeedback.msg : state.quizQuestion.prompt}
        </div>
        ${answerSectionHtml}
        <hr style="border:none;border-top:1px solid var(--mt-border);margin:2px 0;" />
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap;">
          <div style="display:flex;flex-direction:column;gap:10px;flex:1;min-width:260px;">
            <div class="mt-voicing-grid">
              ${drills.map(d => `<button type="button" class="mt-voicing-pill ${state.quizType === d.id ? "active" : ""}" data-quiztype="${d.id}">${d.label}</button>`).join("")}
            </div>
            ${fretRangeFilterHtml}
            ${isShapeQuiz ? `
              <div class="mt-action-row">
                ${qualityFilterHtml}
                ${levelFilterHtml}
              </div>
              ${triadGroupFilterHtml}` : ""}
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px;flex-shrink:0;">
            <div class="mt-action-row">
              <span class="mt-btn">Score: ${state.quizScore.pass} / ${state.quizScore.total}</span>
              ${state.quizTimerActive || state.quizTimedCount > 0 ? `<span class="mt-btn">Avg: ${avgSec}s</span>` : ""}
              <button type="button" class="mt-btn" id="quiz-reset">Reset</button>
            </div>
            <div class="mt-action-row">
              ${state.quizVoiceActive ? `<span class="mt-btn" id="quiz-heard-badge" style="font-weight:500;color:var(--mt-muted);">${lastHeardText ? `Heard: "${lastHeardText}"` : "Listening..."}</span>` : ""}
              <button type="button" class="mt-btn ${state.quizVoiceActive ? "active" : ""}" id="quiz-voice">${state.quizVoiceActive ? "🎙️ Stop Voice" : "🎙️ Use Voice"}</button>
            </div>
            ${state.quizVoiceActive && state.quizType !== "strike_note" ? `
              <div style="font-size:12px;color:var(--mt-muted);text-align:right;">
                ${state.quizType === "find_note"
                  ? `Voice answer requires 2 words: ex: <strong>C natural</strong>, <strong>E flat</strong>, <strong>A sharp</strong>`
                  : state.quizType === "name_caged"
                  ? `Voice answer requires 2 words. ex: <strong>C major</strong>, <strong>E minor</strong>`
                  : `Voice answer requires 2 words. ex: <strong>Major Root</strong>, <strong>Minor first</strong>, <strong>Major second</strong>`}
              </div>` : ""}
            <div class="mt-action-row">
              <button type="button" class="mt-btn ${state.quizTimerActive ? "primary" : ""}" id="quiz-timer-toggle">${state.quizTimerActive ? "⏹ Stop Timer" : "⏱ Start Timer"}</button>
              <label class="mt-slider-wrap">Interval:
                <select class="mt-select" id="quiz-interval-select" style="width:auto;padding:5px 10px;">
                  ${Array.of(2, 3, 4, 5, 7, 10, 15).map(sec => `<option value="${sec}" ${state.quizIntervalSec === sec ? "selected" : ""}>${sec}s</option>`).join("")}
                </select>
              </label>
              ${state.quizTimerActive ? `<span class="mt-btn" id="quiz-timer-badge">${state.quizTimeLeft.toFixed(1)}s</span>` : ""}
            </div>
          </div>
        </div>`;

    } else if (state.mode === "play") {
      const steps = getPracticeSteps();
      const activeIdx = steps.length ? state.practiceStep % steps.length : 0;

      const transportHtml = `
        <div class="mt-action-row" style="justify-content: flex-end;">
          <div class="mt-action-row">
            <button type="button" class="mt-btn ${state.metronomeOn ? "active" : ""}" id="practice-metro">🥁 Metronome</button>
            <button type="button" class="mt-btn ${state.practiceSound ? "active" : ""}" id="practice-sound">${state.practiceSound ? "🔊 Sound" : "🔇 Muted"}</button>
            <button type="button" class="mt-btn" id="practice-prev">◀ Prev</button>
            <button type="button" class="mt-btn primary" id="practice-next">Next ▶</button>
            <button type="button" class="mt-btn" id="practice-auto">${state.isPlaying ? "■ Stop" : "▶ Auto"}</button>
            <label class="mt-slider-wrap">BPM: <span id="bpm-val">${state.bpm}</span><input type="range" id="bpm-slider" min="40" max="160" value="${state.bpm}" /></label>
          </div>
        </div>
        <hr style="border:none;border-top:1px solid var(--mt-border);margin:2px 0;" />
        <div class="mt-action-row">
          <div class="mt-radio-group" role="radiogroup" aria-label="Practice Category">
            <button type="button" class="mt-radio-pill ${state.practiceCategory === "progressions" ? "active" : ""}" data-pcat="progressions"><span class="mt-dot"></span>Chord Progressions</button>
            <button type="button" class="mt-radio-pill ${state.practiceCategory === "arpeggios" ? "active" : ""}" data-pcat="arpeggios"><span class="mt-dot"></span>Arpeggios</button>
            <button type="button" class="mt-radio-pill ${state.practiceCategory === "runs" ? "active" : ""}" data-pcat="runs"><span class="mt-dot"></span>Neck Walks</button>
          </div>
        </div>`;

      let middleHtml = "";
      if (state.practiceCategory === "progressions") {
        const progNames = Object.keys(PROGRESSIONS);
        const styles = Array.of(
          { id: "open", label: "Chords" },
          { id: "caged_zone", label: "CAGED in Zone" },
          { id: "caged_shape", label: "CAGED in Shape" },
          { id: "triads", label: "Triads" }
        );
        const forms = Array.of("C", "A", "G", "E", "D");
        const groups = Array.of(
          { id: "1", label: "Group 1 (1-2-3)" },
          { id: "2", label: "Group 2 (2-3-4)" },
          { id: "3", label: "Group 3 (3-4-5)" },
          { id: "4", label: "Group 4 (4-5-6)" },
          { id: "all", label: "All" }
        );

        let subRowHtml = "";
        if (state.progStyle === "caged_shape") {
          subRowHtml = `
            <div class="mt-voicing-grid">
              ${forms.map(fm => `<button type="button" class="mt-voicing-pill ${state.progCagedShape === fm ? "active" : ""}" data-progcaged="${fm}">${fm} Shape</button>`).join("")}
            </div>`;
        } else if (state.progStyle === "triads") {
          subRowHtml = `
            <div class="mt-voicing-grid">
              ${groups.map(g => `<button type="button" class="mt-voicing-pill ${state.progTriadGroup === g.id ? "active" : ""}" data-progtgroup="${g.id}">${g.label}</button>`).join("")}
            </div>`;
        }

        middleHtml = `
          <select class="mt-select" id="prog-select">
            ${progNames.map(p => `<option value="${p}" ${state.progName === p ? "selected" : ""}>${p}</option>`).join("")}
          </select>
          <div class="mt-voicing-grid">
            ${styles.map(st => `<button type="button" class="mt-voicing-pill ${state.progStyle === st.id ? "active" : ""}" data-progstyle="${st.id}">${st.label}</button>`).join("")}
          </div>
          ${subRowHtml}`;
      } else if (state.practiceCategory === "runs") {
        const runs = Array.of(
          { id: "triads_form", label: "Triads by Form (Inversions)" },
          { id: "caged_walk", label: "CAGED Neck Walk" },
          { id: "octave_sprint", label: "Octave Root Sprint" }
        );
        const grps = Array.of(
          { id: "1", label: "Group 1 (1-2-3)" },
          { id: "2", label: "Group 2 (2-3-4)" },
          { id: "3", label: "Group 3 (3-4-5)" },
          { id: "4", label: "Group 4 (4-5-6)" },
          { id: "all", label: "All Groups" }
        );
        const qualToggle = state.runType !== "octave_sprint" ? `
          <div class="mt-radio-group" role="radiogroup" aria-label="Walk Quality">
            <button type="button" class="mt-radio-pill ${state.runQuality === "major" ? "active" : ""}" data-runqual="major"><span class="mt-dot"></span>Major</button>
            <button type="button" class="mt-radio-pill ${state.runQuality === "minor" ? "active" : ""}" data-runqual="minor"><span class="mt-dot"></span>Minor</button>
          </div>` : "";

        middleHtml = `
          <div class="mt-action-row" style="justify-content: space-between;">
            <div class="mt-voicing-grid">
              ${runs.map(r => `<button type="button" class="mt-voicing-pill ${state.runType === r.id ? "active" : ""}" data-runtype="${r.id}">${r.label}</button>`).join("")}
            </div>
            ${qualToggle}
          </div>
          ${state.runType === "triads_form" ? `
            <div class="mt-voicing-grid">
              ${grps.map(g => `<button type="button" class="mt-voicing-pill ${state.runGroup === g.id ? "active" : ""}" data-rungroup="${g.id}">${g.label}</button>`).join("")}
            </div>` : ""}`;
      } else if (state.practiceCategory === "arpeggios") {
        const forms = Array.of("C", "A", "G", "E", "D");
        const families = Array.of("Chords", "Pentatonic", "Diatonic");
        const famKey = state.arpFamily === "Chords" ? "Triad" : state.arpFamily === "Diatonic" ? "Basic" : "Pentatonic";
        const patList = SCALES[famKey] || SCALES.Triad;
        if (!patList.find(p => p.id === state.arpPatternId)) state.arpPatternId = patList.at(0).id;

        middleHtml = `
          <div class="mt-action-row" style="justify-content: space-between;">
            <div class="mt-radio-group" role="radiogroup" aria-label="Pattern Family">
              ${families.map(fam => `<button type="button" class="mt-radio-pill ${state.arpFamily === fam ? "active" : ""}" data-arpfam="${fam}"><span class="mt-dot"></span>${fam}</button>`).join("")}
            </div>
            <div class="mt-action-row">
              <div class="mt-radio-group" role="radiogroup" aria-label="Direction">
                <button type="button" class="mt-radio-pill ${state.arpDirection === "asc" ? "active" : ""}" data-arpdir="asc"><span class="mt-dot"></span>Asc</button>
                <button type="button" class="mt-radio-pill ${state.arpDirection === "desc" ? "active" : ""}" data-arpdir="desc"><span class="mt-dot"></span>Desc</button>
              </div>
              <div class="mt-radio-group" role="radiogroup" aria-label="Loop Mode">
                <button type="button" class="mt-radio-pill ${state.arpLoopMode === "1" ? "active" : ""}" data-arploop="1"><span class="mt-dot"></span>Single</button>
                <button type="button" class="mt-radio-pill ${state.arpLoopMode === "loop" ? "active" : ""}" data-arploop="loop"><span class="mt-dot"></span>Loop</button>
              </div>
              <div class="mt-radio-group" role="radiogroup" aria-label="Subdivision">
                <button type="button" class="mt-radio-pill ${state.arpSubdiv === 1 ? "active" : ""}" data-arpsub="1"><span class="mt-dot"></span>♩ 1/4</button>
                <button type="button" class="mt-radio-pill ${state.arpSubdiv === 2 ? "active" : ""}" data-arpsub="2"><span class="mt-dot"></span>♪♪ 1/8</button>
              </div>
            </div>
          </div>
          <div class="mt-voicing-grid">
            ${forms.map(fm => `<button type="button" class="mt-voicing-pill ${state.arpForm === fm ? "active" : ""}" data-arpform="${fm}">${fm} Shape</button>`).join("")}
          </div>
          <div class="mt-voicing-grid">
            ${patList.map(pt => `<button type="button" class="mt-voicing-pill ${state.arpPatternId === pt.id ? "active" : ""}" data-arppat="${pt.id}">${pt.label}</button>`).join("")}
          </div>`;
      }

      const cardsHtml = state.practiceCategory === "progressions" ? `
        <div class="mt-voicing-grid">
          ${steps.map((st, idx) => `<button type="button" class="mt-voicing-pill ${activeIdx === idx ? "active" : ""}" data-pstep="${idx}">${st.pillLabel}</button>`).join("")}
        </div>` : "";

      container.innerHTML = transportHtml + middleHtml + cardsHtml;
    }
  }

  function renderAll() {
    const labelGroup = document.getElementById("label-group");
    if (labelGroup) labelGroup.style.display = state.mode === "quiz" ? "none" : "inline-flex";

    const hideFingers = state.mode === "scales" || state.mode === "notes";
    if (hideFingers && state.labelMode === "fingers") state.labelMode = "notes";
    const fingerPill = document.querySelector('#label-group .mt-radio-pill[data-value="fingers"]');
    if (fingerPill) fingerPill.style.display = hideFingers ? "none" : "inline-flex";

    document.querySelectorAll("#mode-group .mt-radio-pill").forEach(b => b.classList.toggle("active", b.dataset.value === state.mode));
    document.querySelectorAll("#view-group .mt-radio-pill").forEach(b => b.classList.toggle("active", b.dataset.value === state.view));
    document.querySelectorAll("#label-group .mt-radio-pill").forEach(b => b.classList.toggle("active", b.dataset.value === state.labelMode));
    renderRootBar();
    renderStage();
    renderControls();
  }

  const app = document.getElementById("music-trainer-app");
  app.addEventListener("click", e => {
    const modeBtn = e.target.closest("#mode-group .mt-radio-pill");
     if (modeBtn) {
      stopPlayback();
      stopQuizTimer();
      if (state.quizVoiceActive && speechRec) { state.quizVoiceActive = false; speechRec.stop(); }
      state.mode = modeBtn.dataset.value;
      if (state.mode === "quiz") generateQuizQuestion();
      renderAll();
      return;
    }
    const viewBtn = e.target.closest("#view-group .mt-radio-pill");
    if (viewBtn) { state.view = viewBtn.dataset.value; renderAll(); return; }
    const labelBtn = e.target.closest("#label-group .mt-radio-pill");
    if (labelBtn) { state.labelMode = labelBtn.dataset.value; renderAll(); return; }
    const rootBtn = e.target.closest(".mt-root-btn");
    if (rootBtn) { state.root = Number(rootBtn.dataset.root); renderAll(); return; }

    const catBtn = e.target.closest("[data-chordcat]");
    if (catBtn) { state.chordCategory = catBtn.dataset.chordcat; renderAll(); return; }
    const qualBtn = e.target.closest("[data-quality]");
    
    if (e.target.id === "toggle-sections") { state.showSections = !state.showSections; renderAll(); return; }
    const secBtn = e.target.closest("[data-cagedsec]");
    if (secBtn) { state.cagedSection = secBtn.dataset.cagedsec; renderAll(); return; }


    if (qualBtn) { state.chordQuality = qualBtn.dataset.quality; renderAll(); return; }
    const tgBtn = e.target.closest("[data-triadgroup]");
    if (tgBtn) { state.triadGroup = Number(tgBtn.dataset.triadgroup); renderAll(); return; }
    const tiBtn = e.target.closest("[data-triadinv]");
    if (tiBtn) { state.triadInversion = Number(tiBtn.dataset.triadinv); renderAll(); return; }

    if (e.target.id === "strum-btn") { strumVoicing(getActiveVoicing()); return; }
    const voicingBtn = e.target.closest("[data-voicing]");
    if (voicingBtn) { state.chordVoicingId = voicingBtn.dataset.voicing; renderAll(); return; }
    const scaleFamBtn = e.target.closest("[data-scalefam]");
    if (scaleFamBtn) { state.scaleFamily = scaleFamBtn.dataset.scalefam; renderAll(); return; }
    const scaleIdBtn = e.target.closest("[data-scaleid]");
    if (scaleIdBtn) { state.scaleId = scaleIdBtn.dataset.scaleid; renderAll(); return; }
    const degBtn = e.target.closest("[data-deg]");
    if (degBtn) { const d = Number(degBtn.dataset.deg); state.selectedDegrees.has(d) ? state.selectedDegrees.delete(d) : state.selectedDegrees.add(d); renderAll(); return; }
    if (e.target.id === "deg-naturals") {
      state.accidentalMode = "sharp";
      state.selectedDegrees.clear();
      Array.of(0, 2, 4, 5, 7, 9, 11).forEach(pc => state.selectedDegrees.add((pc - state.root + 12) % 12));
      renderAll();
      return;
    }
    if (e.target.id === "deg-sharps") {
      state.accidentalMode = "sharp";
      state.selectedDegrees.clear();
      Array.of(1, 3, 6, 8, 10).forEach(pc => state.selectedDegrees.add((pc - state.root + 12) % 12));
      renderAll();
      return;
    }
    if (e.target.id === "deg-flats") {
      state.accidentalMode = "flat";
      state.selectedDegrees.clear();
      Array.of(1, 3, 6, 8, 10).forEach(pc => state.selectedDegrees.add((pc - state.root + 12) % 12));
      renderAll();
      return;
    }
    if (e.target.id === "deg-all") { state.accidentalMode = "sharp"; for (let i = 0; i < 12; i++) state.selectedDegrees.add(i); renderAll(); return; }
    if (e.target.id === "deg-clear") { state.accidentalMode = "sharp"; state.selectedDegrees.clear(); renderAll(); return; }
   
    const quizTypeBtn = e.target.closest("[data-quiztype]");
    if (quizTypeBtn) { stopQuizTimer(); state.quizType = quizTypeBtn.dataset.quiztype; generateQuizQuestion(); renderAll(); return; }

    const qQualBtn = e.target.closest("[data-qqual]");
    if (qQualBtn) { state.quizQuality = qQualBtn.dataset.qqual; generateQuizQuestion(); renderAll(); return; }

    const qGrpBtn = e.target.closest("[data-qtgroup]");
    if (qGrpBtn) { state.quizTriadGroup = qGrpBtn.dataset.qtgroup; generateQuizQuestion(); renderAll(); return; }

    const qFretModeBtn = e.target.closest("[data-qfretmode]");
    if (qFretModeBtn) { state.quizFretMode = qFretModeBtn.dataset.qfretmode; generateQuizQuestion(); renderAll(); return; }

    const qLvlBtn = e.target.closest("[data-qlevel]");
    if (qLvlBtn) { state.quizLevel = Number(qLvlBtn.dataset.qlevel); generateQuizQuestion(); renderAll(); return; }

    const quizOptBtn = e.target.closest("[data-quizopt]");
    if (quizOptBtn) {
      const isShapeQuiz = state.quizType === "name_caged" || state.quizType === "name_triad";
      if (isShapeQuiz && state.quizLevel >= 3) handleAdvancedPick("shape", quizOptBtn.dataset.quizopt);
      else handleQuizAnswer(quizOptBtn.dataset.quizopt);
      return;
    }

    const quizRootBtn = e.target.closest("[data-quizroot]");
    if (quizRootBtn) {
      handleAdvancedPick("root", quizRootBtn.dataset.quizroot);
      return;
    }

    if (e.target.id === "quiz-voice") { toggleVoiceRecognition(); return; }

    if (e.target.id === "quiz-timer-toggle") {
      state.quizTimerActive = !state.quizTimerActive;
      if (state.quizTimerActive) startQuizCountdown();
      else stopQuizTimer();
      renderControls();
      return;
    }

    if (e.target.id === "quiz-reset") {
      state.quizScore = { pass: 0, total: 0 };
      state.quizTotalTimeMs = 0;
      state.quizTimedCount = 0;
      generateQuizQuestion();
      renderAll();
      return;
    }

    if (e.target.id === "quiz-next") { generateQuizQuestion(); renderAll(); return; }

    const hitTarget = e.target.closest("[data-hit-s]");
    if (hitTarget && state.mode === "quiz" && state.quizType === "strike_note" && state.quizQuestion) {
      const s = Number(hitTarget.dataset.hitS), f = Number(hitTarget.dataset.hitF);
      const pc = (STRING_TUNING[s] + f) % 12;
      const fMin = state.quizFretMode === "range" ? Math.min(state.quizFretMin, state.quizFretMax) : 0;
      const fMax = state.quizFretMode === "range" ? Math.max(state.quizFretMin, state.quizFretMax) : 16;
      const inRange = f >= fMin && f <= fMax;
      const isCorrect = s === state.quizQuestion.targetS && pc === state.quizQuestion.targetPc && inRange;
      state.quizQuestion.markers = Array.of({ s, fret: f, isRoot: isCorrect, text: NOTES[pc] });
      const rangeNote = state.quizFretMode === "range" ? ` within frets ${fMin}–${fMax}` : "";
      const failMsg = `You hit ${NOTES[pc]} on String ${s + 1} (Fret ${f}) — look for ${NOTES[state.quizQuestion.targetPc]} on String ${state.quizQuestion.targetS + 1}${rangeNote}`;
      finalizeQuizResult(isCorrect, failMsg);
      return;
    }

    const pCatBtn = e.target.closest("[data-pcat]");
    if (pCatBtn) { stopPlayback(); state.practiceCategory = pCatBtn.dataset.pcat; state.practiceStep = 0; renderAll(); return; }
    const arpFormBtn = e.target.closest("[data-arpform]");
    if (arpFormBtn) { stopPlayback(); state.arpForm = arpFormBtn.dataset.arpform; state.practiceStep = 0; renderAll(); return; }
    const arpFamBtn = e.target.closest("[data-arpfam]");
    if (arpFamBtn) { stopPlayback(); state.arpFamily = arpFamBtn.dataset.arpfam; state.practiceStep = 0; renderAll(); return; }
    const arpPatBtn = e.target.closest("[data-arppat]");
    if (arpPatBtn) { stopPlayback(); state.arpPatternId = arpPatBtn.dataset.arppat; state.practiceStep = 0; renderAll(); return; }
    const arpDirBtn = e.target.closest("[data-arpdir]");
    if (arpDirBtn) { stopPlayback(); state.arpDirection = arpDirBtn.dataset.arpdir; state.practiceStep = 0; renderAll(); return; }
    const arpLoopBtn = e.target.closest("[data-arploop]");
    if (arpLoopBtn) { stopPlayback(); state.arpLoopMode = arpLoopBtn.dataset.arploop; state.practiceStep = 0; renderAll(); return; }
    const arpSubBtn = e.target.closest("[data-arpsub]");
    if (arpSubBtn) { state.arpSubdiv = Number(arpSubBtn.dataset.arpsub); if (state.isPlaying) startPlayExercise(); else renderControls(); return; }
    if (e.target.id === "practice-metro") {
      state.metronomeOn = !state.metronomeOn;
      if (state.metronomeOn && state.isPlaying) startMetronome();
      else if (!state.metronomeOn) stopMetronome();
      renderControls();
      return;
    }
    const progStyleBtn = e.target.closest("[data-progstyle]");
    if (progStyleBtn) { state.progStyle = progStyleBtn.dataset.progstyle; renderAll(); return; }
    const progCagedBtn = e.target.closest("[data-progcaged]");
    if (progCagedBtn) { state.progCagedShape = progCagedBtn.dataset.progcaged; renderAll(); return; }
    const progTGrpBtn = e.target.closest("[data-progtgroup]");
    if (progTGrpBtn) { state.progTriadGroup = progTGrpBtn.dataset.progtgroup; renderAll(); return; }
    const runTypeBtn = e.target.closest("[data-runtype]");
    if (runTypeBtn) { stopPlayback(); state.runType = runTypeBtn.dataset.runtype; state.practiceStep = 0; renderAll(); return; }
    const runQualBtn = e.target.closest("[data-runqual]");
    if (runQualBtn) { stopPlayback(); state.runQuality = runQualBtn.dataset.runqual; state.practiceStep = 0; renderAll(); return; }
    const runGrpBtn = e.target.closest("[data-rungroup]");
    if (runGrpBtn) { stopPlayback(); state.runGroup = runGrpBtn.dataset.rungroup; state.practiceStep = 0; renderAll(); return; }
    const pStepBtn = e.target.closest("[data-pstep]");
    if (pStepBtn) {
      state.practiceStep = Number(pStepBtn.dataset.pstep);
      renderAll();
      const steps = getPracticeSteps();
      if (state.practiceSound && steps[state.practiceStep]?.voicing) strumVoicing(steps[state.practiceStep].voicing);
      return;
    }
    if (e.target.id === "practice-sound") { state.practiceSound = !state.practiceSound; renderControls(); return; }
    if (e.target.id === "practice-prev") {
      const steps = getPracticeSteps();
      if (!steps.length) return;
      state.practiceStep = (state.practiceStep - 1 + steps.length) % steps.length;
      renderAll();
      if (state.practiceSound && steps[state.practiceStep]?.voicing) strumVoicing(steps[state.practiceStep].voicing);
      return;
    }
    if (e.target.id === "practice-next") {
      const steps = getPracticeSteps();
      if (!steps.length) return;
      state.practiceStep = (state.practiceStep + 1) % steps.length;
      renderAll();
      if (state.practiceSound && steps[state.practiceStep]?.voicing) strumVoicing(steps[state.practiceStep].voicing);
      return;
    }
    if (e.target.id === "practice-auto") {
      if (state.isPlaying) { stopPlayback(); renderControls(); return; }
      startPlayExercise();
      return;
    }

  });

  app.addEventListener("change", e => {
    if (e.target.id === "prog-select") {
      stopPlayback();
      state.progName = e.target.value;
      state.practiceStep = 0;
      renderAll();
    } else if (e.target.id === "quiz-interval-select") {
      state.quizIntervalSec = Number(e.target.value);
      if (state.quizTimerActive) startQuizCountdown();
    } else if (e.target.id === "quiz-fret-min") {
      state.quizFretMin = Number(e.target.value);
      generateQuizQuestion();
      renderAll();
    } else if (e.target.id === "quiz-fret-max") {
      state.quizFretMax = Number(e.target.value);
      generateQuizQuestion();
      renderAll();
    }
  });

  app.addEventListener("input", e => {
    if (e.target.id === "bpm-slider") {
      state.bpm = Number(e.target.value);
      const span = document.getElementById("bpm-val");
      if (span) span.textContent = state.bpm;
      if (state.isPlaying) startPlayExercise();
    }
  });

  function renderRootBar() {
    const bar = document.getElementById("root-group");
    if (state.mode === "quiz") {
      bar.style.display = "none";
      return;
    }
    bar.style.display = "flex";
    bar.innerHTML = NOTES.map((n, idx) =>
      `<button type="button" class="mt-root-btn ${state.root === idx ? "active" : ""}" data-root="${idx}">${n}</button>`
    ).join("");
  }

  renderAll();
})();

