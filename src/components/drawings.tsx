// Drawings and fixed interface pieces of the sheet, one component each. No wording that changes lives here.
import type { CSSProperties } from 'react';
import { process as stagesOf } from '@/content';

export function SymbolDefs() {
  return (
    <>
      <svg className="defs" aria-hidden="true" focusable="false">
        <filter id="ink" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.62" numOctaves="2" seed="11" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="1.5" xChannelSelector="R" yChannelSelector="G" result="r" />
          <feGaussianBlur in="r" stdDeviation="0.62" result="s" />
          <feColorMatrix in="s" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 13 -5.4" />
        </filter>
        <filter id="inkb" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="2.6" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale=".22" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <symbol id="m-ss" viewBox="0 0 32 32">
          <circle cx="13.5" cy="13.5" r="9" />
          <path d="M20.2 20.2 L28 28" />
          <path d="M9.4 13.8 L12.4 16.8 L17.8 10.6" />
        </symbol>
        <symbol id="m-gen" viewBox="0 0 32 32">
          <path d="M12.5 9 L5.5 16 L12.5 23 M19.5 9 L26.5 16 L19.5 23" />
        </symbol>
        <symbol id="m-typ" viewBox="0 0 32 32">
          <path d="M8 4.5 H19.5 L24.5 9.5 V27.5 H8 Z M19.5 4.5 V9.5 H24.5" />
          <path d="M12 14.5 H20.5 M12 18.5 H20.5 M12 22.5 H17" />
        </symbol>
        <symbol id="m-brd" viewBox="0 0 32 32">
          <path d="M13.6 18.4 L18.4 13.6" />
          <path d="M15 9.6 L18.4 6.2 A5.2 5.2 0 0 1 25.8 13.6 L22.4 17" />
          <path d="M17 22.4 L13.6 25.8 A5.2 5.2 0 0 1 6.2 18.4 L9.6 15" />
        </symbol>
        <symbol id="m-3d" viewBox="0 0 32 32">
          <path d="M7 11.5 H25 L23.4 27 H8.6 Z" />
          <path d="M12 14.5 V9.5 A4 4 0 0 1 20 9.5 V14.5" />
        </symbol>
        <symbol id="m-loc" viewBox="0 0 32 32">
          <path d="M16 28 C16 28 7.2 18.7 7.2 12.6 A8.8 8.8 0 0 1 24.8 12.6 C24.8 18.7 16 28 16 28 Z" />
          <circle cx="16" cy="12.6" r="2.6" />
        </symbol>
        <symbol id="m-awd" viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="12" />
          <path d="M11 16.3 L14.6 19.8 L21.2 12.8" />
        </symbol>
        <symbol id="m-ref" viewBox="0 0 32 32">
          <rect x="4" y="9" width="24" height="14" rx="7" />
          <path d="M13 19 L19 13 M14.5 13 H19 V17.5" />
        </symbol>
        <symbol id="m-sel" viewBox="0 0 32 32">
          <path d="M16 4 C16.8 11.6 20.4 15.2 28 16 C20.4 16.8 16.8 20.4 16 28 C15.2 20.4 11.6 16.8 4 16 C11.6 15.2 15.2 11.6 16 4 Z" />
        </symbol>
        <symbol id="m-str" viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="12" />
          <path d="M16 9.4 L17.9 13.8 L22.6 14.2 L19 17.3 L20.1 21.9 L16 19.4 L11.9 21.9 L13 17.3 L9.4 14.2 L14.1 13.8 Z" />
        </symbol>
      </svg>
    </>
  );
}

export function PreRegister() {
  return (
    <>
      <div className="pre-reg">
        <svg viewBox="0 0 22 22">
          <circle cx="11" cy="11" r="6" />
          <path d="M11 0V22M0 11H22" />
        </svg>
        <i />
        <svg viewBox="0 0 22 22" style={{ animationDelay: "1.9s" }}>
          <circle cx="11" cy="11" r="6" />
          <path d="M11 0V22M0 11H22" />
        </svg>
      </div>
    </>
  );
}

export function PreStamp() {
  return (
    <>
      <svg viewBox="0 0 120 120">
        <circle className="s1" cx="60" cy="60" r="56" pathLength="1" strokeWidth="2.6" />
        <circle className="s2" cx="60" cy="60" r="44" pathLength="1" strokeWidth="1" />
        <circle className="s3" cx="57" cy="45" r="12" pathLength="1" strokeWidth="2" />
        <path className="s3 b" d="M66 54 L75 63" pathLength="1" strokeWidth="2.6" />
        <text className="s4" x="60" y="84" textAnchor="middle">
          {"APPROVED"}
        </text>
      </svg>
    </>
  );
}

export function SoundButton() {
  return (
    <>
      <button className="snd mk" id="sndBtn" type="button" aria-pressed="false" aria-label="Sound">
        <svg viewBox="0 0 20 16" aria-hidden="true">
          <path d="M2 6 H5 L9 2.5 V13.5 L5 10 H2 Z" />
          <path className="w1" d="M12 5.5 Q14 8 12 10.5" />
          <path className="w2" d="M14.5 3.5 Q18 8 14.5 12.5" />
          <path className="wx" d="M12.5 5.5 L17.5 10.5 M17.5 5.5 L12.5 10.5" />
        </svg>
        <span className="snd-l">
          {"SOUND"}
        </span>
        {' '}
        <span className="snd-t">
          {"OFF"}
        </span>
      </button>
    </>
  );
}

export function InkFilter() {
  return (
    <>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <filter id="rcInk" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.4 1.62" result="m" />
          <feComposite in="SourceGraphic" in2="m" operator="in" result="s" />
          <feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="1" seed="9" result="w" />
          <feDisplacementMap in="s" in2="w" scale="2.2" />
        </filter>
      </svg>
    </>
  );
}

export function PassStrap() {
  return (
    <>
      <span className="pass-strap" aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <line x1="48.6" y1="100" x2="34" y2="0" />
          <line x1="51.4" y1="100" x2="66" y2="0" />
        </svg>
      </span>
    </>
  );
}

export function PassStamp() {
  return (
    <>
      <svg viewBox="0 0 140 140">
        <defs>
          <path id="psP" d="M70 70 m-53 0 a53 53 0 1 1 106 0 a53 53 0 1 1 -106 0" />
        </defs>
        <g>
          <circle cx="70" cy="70" r="67" fill="none" stroke="currentColor" strokeWidth="3.2" />
          <circle cx="70" cy="70" r="62" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle cx="70" cy="70" r="44" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <text style={{ fontSize: "8.6px", letterSpacing: ".1em" }}>
            <textPath href="#psP" textLength="328" lengthAdjust="spacingAndGlyphs">
              {"SAWON SAHA · FACE CONTROL · DHAKA · "}
            </textPath>
          </text>
          <text x="70" y="68" textAnchor="middle" style={{ fontSize: "13px" }}>
            {"FACE ID"}
          </text>
          <text x="70" y="85" textAnchor="middle" style={{ fontSize: "10px", letterSpacing: ".1em" }}>
            {"APPROVED"}
          </text>
        </g>
      </svg>
    </>
  );
}

export function BoltIn() {
  return (
    <>
      <svg className="bolt" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
        <path className="main" pathLength="1" d="M22 -4 L17 10 L20.5 11.4 L12 26 L15.5 27.6 L8 42" />
        <path className="main" pathLength="1" d="M92 -4 L86 12 L89.5 13.4 L80 30 L83.5 31.8 L76 48 L79.5 49.6 L73 62" />
        <path className="br" pathLength="1" d="M12 26 L19 35 L17.5 36.5 L23 45" />
        <path className="br" pathLength="1" d="M80 30 L72 39 L74 40.4 L67 50" />
        <path className="main origin" pathLength="1" d="M71 -4 L64 8 L67.5 9.5 L57.5 22 L61 23.5 L50 37 L53.5 38.6 L45 51 L49 52.8 L46.5 62 L52 70" />
        <path className="br" pathLength="1" d="M57.5 22 L63 30 L61 31.4 L68.5 41" />
        <path className="br" pathLength="1" d="M50 37 L42.5 45 L44.5 46.6 L37 56" />
        <path className="br" pathLength="1" d="M45 51 L55.5 58 L53.6 59.6 L59.5 66.5" />
      </svg>
    </>
  );
}

export function BoltOut() {
  return (
    <>
      <svg className="bolt" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
        <path className="main" pathLength="1" d="M30 -4 L24 9 L27.5 10.5 L19 24 L22.5 25.5 L14 40" />
        <path className="main origin" pathLength="1" d="M55 -4 L49 10 L52.5 11.6 L43 27 L47 28.8 L38 44 L42 46 L35 60 L40 62 L33 78" />
        <path className="main" pathLength="1" d="M86 -4 L80 10 L83 11.5 L74 27 L77.5 28.5 L68 45 L72 47 L64 60" />
        <path className="br" pathLength="1" d="M49 10 L57 19 L55 20.5 L62 31" />
        <path className="br" pathLength="1" d="M43 27 L35 34 L37 35.6 L30 45" />
        <path className="br" pathLength="1" d="M74 27 L82 36 L80.5 37.5 L86 46" />
        <path className="br" pathLength="1" d="M38 44 L46 52 L44.5 53.5 L50 62" />
      </svg>
    </>
  );
}

export function LegendCards() {
  return (
    <>
      <div className="lg-g" id="lgG">
        <a className="lg-c" data-k="photo" href="#pass" data-ev="legend-photo">
          <span className="lg-n mk">
            <span>
              <span className="lg-dm">{"HOVER"}</span><span className="lg-dt">{"TAP"}</span>
            </span>
          </span>
          <span className="lg-s" aria-hidden="true">
            <span className="lg-f">
              <svg viewBox="0 0 118 132">
                <path d="M59 34a16 16 0 1 0 .1 0M20 118c2-26 18-40 39-40s37 14 39 40" fill="none" stroke="currentColor" strokeWidth="1.4" />
              </svg>
              <i className="lg-band" />
              <svg viewBox="0 0 118 132" className="lg-top">
                <path d="M59 34a16 16 0 1 0 .1 0M20 118c2-26 18-40 39-40s37 14 39 40" fill="none" stroke="var(--paper)" strokeWidth="1.4" />
              </svg>
            </span>
            <i className="lg-cur lg-cur1" />
          </span>
          <b className="lg-t mk">
            <span className="lg-dm">{"Hover over the drawing"}</span><span className="lg-dt">{"Tap the drawing"}</span>
          </b>
          <span className="lg-d lg-dm">
            {"It turns into the real photo"}
          </span>
          <span className="lg-d lg-dt">
            {"It turns into the real photo"}
          </span>
        </a>
        <a className="lg-c" data-k="shoot" href="#pass" data-ev="legend-shoot">
          <span className="lg-n mk">
            <span>
              {"SHOOT"}
            </span>
          </span>
          <span className="lg-s" aria-hidden="true">
            <span className="lg-f">
              <svg viewBox="0 0 118 132">
                <path d="M59 34a16 16 0 1 0 .1 0M20 118c2-26 18-40 39-40s37 14 39 40" fill="none" stroke="currentColor" strokeWidth="1.4" />
              </svg>
              <i className="lg-h1 mk">
                {"OK"}
              </i>
              <i className="lg-h2 mk">
                {"A+"}
              </i>
              <i className="lg-h3 mk">
                {"OK"}
              </i>
            </span>
            <i className="lg-cur lg-cur2" />
          </span>
          <b className="lg-t mk">
            {"Hold to fire the label gun"}
          </b>
          <span className="lg-d">
            {"Hold on the photo or click here: the gun comes out"}
          </span>
        </a>
        <a className="lg-c" data-k="open" href="#work" data-ev="legend-open">
          <span className="lg-n mk">
            <span>
              {"OPEN"}
            </span>
          </span>
          <span className="lg-s" aria-hidden="true">
            <span className="lg-f lg-ink">
              <i className="lg-b" />
              <i className="lg-b lg-b2" />
            </span>
            <i className="lg-cur lg-cur3" />
          </span>
          <b className="lg-t mk">
            {"Open any case"}
          </b>
          <span className="lg-d lg-dm">
            {"Each case has its own ink and its own cursor"}
          </span>
          <span className="lg-d lg-dt">
            {"Each case has its own ink"}
          </span>
        </a>
        <a className="lg-c" data-k="swipe" href="#work" data-ev="legend-swipe">
          <span className="lg-n mk">
            <span>
              {"SWIPE"}
            </span>
          </span>
          <span className="lg-s" aria-hidden="true">
            <span className="lg-f lg-sw">
              <i className="lg-p1" />
              <i className="lg-p2" />
            </span>
            <i className="lg-cur lg-cur4" />
          </span>
          <b className="lg-t mk">
            {"Swipe between cases"}
          </b>
          <span className="lg-d">
            {"Left and right: next case. Down: close"}
          </span>
        </a>
        <a className="lg-c" data-k="print" href="#vl" data-ev="legend-print">
          <span className="lg-n mk">
            <span>
              {"PRINT"}
            </span>
          </span>
          <span className="lg-s" aria-hidden="true">
            <span className="lg-f lg-pr">
              <i className="lg-slot" />
              <span className="lg-tk">
                <i />
                <i />
                <i />
                <em className="mk">
                  {"QC"}
                </em>
              </span>
            </span>
          </span>
          <b className="lg-t mk">
            {"Print your receipt"}
          </b>
          <span className="lg-d">
            {"Everything you opened, with your name on it"}
          </span>
        </a>
      </div>
    </>
  );
}

export function ProcessFlow() {
  return (
    <>
      <div className="flow">
        <svg viewBox="0 0 1000 360" aria-hidden="true">
          <g className="tags">
            <rect x="262" y="4" width="76" height="22" />
            <text x="300" y="19">
              {"BRIEF"}
            </text>
            <rect x="530" y="4" width="80" height="22" />
            <text x="570" y="19">
              {"STAGE"}
            </text>
            <rect x="880" y="4" width="110" height="22" />
            <text x="935" y="19">
              {"READY"}
            </text>
          </g>
          <path className="ln" d="M0 190 H300" />
          <g className="br" data-i="0" data-p="25">
            <path className="ln" d="M300 190 C 420 190, 410 70, 520 70 M820 70 H852" />
            <rect className="hit" x="520" y="48" width="470" height="44" />
            <text className="lbl" x="530" y="75">
              {stagesOf.stages[0].t}
            </text>
            <g transform="translate(852 56)">
              <circle className="disc" cx="14" cy="14" r="17" />
              <use href={`#${stagesOf.stages[0].mark}`} width="28" height="28" />
            </g>
            <path className="mt-bg" d="M890 70 H990" />
            <path className="mt" d="M890 70 H990" pathLength="1" />
            <text className="pct" x="990" y="61">
              {"25%"}
            </text>
          </g>
          <g className="br" data-i="1" data-p="50">
            <path className="ln" d="M300 190 C 420 190, 410 150, 520 150 M820 150 H852" />
            <rect className="hit" x="520" y="128" width="470" height="44" />
            <text className="lbl" x="530" y="155">
              {stagesOf.stages[1].t}
            </text>
            <g transform="translate(852 136)">
              <circle className="disc" cx="14" cy="14" r="17" />
              <use href={`#${stagesOf.stages[1].mark}`} width="28" height="28" />
            </g>
            <path className="mt-bg" d="M890 150 H990" />
            <path className="mt" d="M890 150 H990" pathLength="1" />
            <text className="pct" x="990" y="141">
              {"50%"}
            </text>
          </g>
          <g className="br" data-i="2" data-p="75">
            <path className="ln" d="M300 190 C 420 190, 410 230, 520 230 M820 230 H852" />
            <rect className="hit" x="520" y="208" width="470" height="44" />
            <text className="lbl" x="530" y="235">
              {stagesOf.stages[2].t}
            </text>
            <g transform="translate(852 216)">
              <circle className="disc" cx="14" cy="14" r="17" />
              <use href={`#${stagesOf.stages[2].mark}`} width="28" height="28" />
            </g>
            <path className="mt-bg" d="M890 230 H990" />
            <path className="mt" d="M890 230 H990" pathLength="1" />
            <text className="pct" x="990" y="221">
              {"75%"}
            </text>
          </g>
          <g className="br" data-i="3" data-p="100">
            <path className="ln" d="M300 190 C 420 190, 410 310, 520 310 M820 310 H852" />
            <rect className="hit" x="520" y="288" width="470" height="44" />
            <text className="lbl" x="530" y="315">
              {stagesOf.stages[3].t}
            </text>
            <g transform="translate(852 296)">
              <circle className="disc" cx="14" cy="14" r="17" />
              <use href={`#${stagesOf.stages[3].mark}`} width="28" height="28" />
            </g>
            <path className="mt-bg" d="M890 310 H990" />
            <path className="mt" d="M890 310 H990" pathLength="1" />
            <text className="pct" x="990" y="301">
              {"100%"}
            </text>
          </g>
          <circle className="hub" cx="300" cy="190" r="9" />
        </svg>
      </div>
    </>
  );
}

export function CvStamp() {
  return (
    <>
      <svg viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="60" cy="60" r="46" fill="none" stroke="currentColor" strokeWidth="1" />
        <text x="60" y="56" textAnchor="middle" fontSize="15" letterSpacing="2">
          {"ASKED"}
        </text>
        <text className="cvd-sd" x="60" y="76" textAnchor="middle" fontSize="9" letterSpacing="1.5">
          {"SS-2026"}
        </text>
      </svg>
    </>
  );
}

export function ReceiptSlot() {
  return (
    <>
      <div className="vl" id="vl">
        <div className="vl-head mk">
          <span>
            {"YOUR RECEIPT"}
          </span>
          <span className="vl-hint">
            <span>
              {"ACHIEVEMENTS"}
            </span>
            {' '}
            <span className="ach-c" id="achCount">
              {"00/14"}
            </span>
          </span>
        </div>
        <div className="vl-mouth" aria-hidden="true" />
        <div className="vl-slot">
          <div className="vl-tab mk" id="vlTab" aria-hidden="true" />
          <div className="vl-paper" id="vlPaper">
            <div className="vl-pin" id="vlPin">
              <iframe id="vlFrame" title="Your printed receipt" scrolling="no" tabIndex={-1} aria-hidden="true" />
            </div>
          </div>
          <div className="vl-card mk" id="vlCard" />
        </div>
        <div className="vl-act">
          <div className="vl-done" id="vlDone" hidden>
            <div className="vl-dh mk">
              {"THIS IS A GUEST RECEIPT. MAKE IT YOURS"}
            </div>
            <label className="vl-name mk">
              <span>
                {"YOUR NAME"}
              </span>
              <input id="vlName" type="text" maxLength={22} autoComplete="off" spellCheck={false} placeholder="Your name" />
            </label>
            <div className="vl-who mk">
              <span>
                {"WHO ARE YOU?"}
              </span>
              <div className="vl-chips" id="vlWho" />
              <input id="vlRole" type="text" maxLength={26} autoComplete="off" spellCheck={false} placeholder="Your role" aria-label="Your role" hidden />
            </div>
            <div className="vl-opts">
              <a className="vl-opt vl-opt-m mk" href="#vl">
                <b>
                  {"✦ PRINT IT IN MY NAME ↻"}
                </b>
                <span>
                  {"Your name, your role and a pattern made from both"}
                </span>
              </a>
            </div>
            <div className="vl-row">
              <button className="copy mk vl-btn go" id="vlSave2" type="button">
                {"SAVE PNG ↓"}
              </button>
            </div>
          </div>
          <span className="vl-why mk" id="vlWhy">
            {"The receipt prints as you scroll. It stays in this browser, nothing is sent."}
          </span>
        </div>
      </div>
    </>
  );
}

export function Seal() {
  return (
    <>
      <div className="seal" id="seal" aria-hidden="true">
        <svg viewBox="0 0 160 160">
          <defs>
            <path id="sealP" d="M80 80 m-61 0 a61 61 0 1 1 122 0 a61 61 0 1 1 -122 0" />
          </defs>
          <circle className="o" cx="80" cy="80" r="76" />
          <circle className="i" cx="80" cy="80" r="50" />
          <text className="ring">
            <textPath href="#sealP" id="sealT" textLength="378" lengthAdjust="spacing">
              {"AWARD"}
            </textPath>
          </text>
          <use id="sealM" href="#m-awd" x="60" y="44" width="40" height="40" />
          <text id="sealL" x="80" y="106" textAnchor="middle">
            {"GOLD"}
          </text>
        </svg>
        <span className="seal-lg" id="sealLg" />
      </div>
    </>
  );
}

export function Target() {
  return (
    <>
      <div className="tgt" id="tgt" aria-hidden="true">
        <svg viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="38" />
          <circle cx="40" cy="40" r="26" />
          <circle cx="40" cy="40" r="13" />
          <circle className="eye" cx="40" cy="40" r="3.2" />
          <path d="M40 0 V8 M40 72 V80 M0 40 H8 M72 40 H80" />
          <circle className="clk-bg" cx="40" cy="40" r="47" />
          <circle className="clk" id="tgtClk" cx="40" cy="40" r="47" />
        </svg>
        <span className="tgt-l mk">
          {"QC POINT · "}
          <span className="tgt-s" id="tgtS">
            {"15"}
          </span>
          {"S"}
        </span>
      </div>
    </>
  );
}

export function Ammo() {
  return (
    <>
      <span className="amm mk" id="amm" aria-hidden="true">
        <span className="amm-n" id="ammN">
          {"30"}
        </span>
        {" · "}
        <span id="ammS">
          {"000"}
        </span>
      </span>
    </>
  );
}

export function Hud() {
  return (
    <>
      <div className="hud mk" id="hud" aria-hidden="true">
        <span>
          {"ROLL "}
          <b id="hudM">
            {"30 "}
          </b>
          {"/30"}
        </span>
        <span>
          {"SCORE "}
          <b id="hudS">
            {"000"}
          </b>
        </span>
        <span className="hud-t" aria-hidden="true">
          <i id="hudT" />
        </span>
      </div>
    </>
  );
}

export function QcTicket() {
  return (
    <>
      <div className="rpt mk" id="rpt" role="dialog" aria-label="QC ticket" hidden data-lenis-prevent="">
        <div className="rpt-h">
          <span>
            {"QC TICKET"}
          </span>
          <button className="rpt-x" id="rX" type="button" aria-label="Close">
            {"×"}
          </button>
        </div>
        <div className="rpt-b">
          <div className="rpt-tkw" id="rTkW">
            <canvas className="rpt-tk" id="rTk" width={1080} height={1980} role="img" aria-label="Your QC ticket: hit map and score" />
            <i className="rpt-hl" id="rHl" aria-hidden="true">
              <b>
                {"SS"}
              </b>
            </i>
            <i className="rpt-sh" id="rSh" aria-hidden="true" />
            <i className="rpt-hint" id="rHint" aria-hidden="true" />
          </div>
          <div className="rpt-c">
            <div className="rpt-s" id="rS" hidden>
              {"000"}
            </div>
            <div className="rpt-g" hidden>
              <div>
                <b>
                  {"ACC "}
                </b>
                <span id="rA">
                  {"0%"}
                </span>
              </div>
              <div>
                <b>
                  {"CENTER "}
                </b>
                <span id="rB">
                  {"0"}
                </span>
              </div>
              <div>
                <b>
                  {"BEST "}
                </b>
                <span id="rP">
                  {"000"}
                </span>
              </div>
            </div>
            <div className="rpt-nx" id="rNx" hidden />
            <div className="rpt-bk" id="rBk" hidden />
            <form className="rpt-f" id="rF" hidden>
              <label htmlFor="rN">
                {"YOUR NAME"}
              </label>
              <div>
                <input id="rN" maxLength={14} />
              </div>
            </form>
            <div className="rpt-do">
              <button className="rpt-a" id="rAgain" type="button">
                {"LABEL AGAIN ▸"}
              </button>
              <button className="rpt-pin" id="rPin" type="button" hidden />
              <button className="rpt-lk" id="rSave" type="button">
                {"SAVE PNG ↓"}
              </button>
            </div>
            <div className="rpt-pm" id="rPm" hidden />
            <div className="rpt-t" id="rTip" />
            <div className="rpt-l">
              <div className="rpt-lh" hidden />
              <ol id="rL" hidden />
              <div className="rpt-n" id="rLn" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export function GoLayer() {
  return (
    <>
      <div className="go mk" id="go" aria-hidden="true" />
    </>
  );
}

export function CursorTool() {
  return (
    <>
      <div className="cur" id="cur" aria-hidden="true">
        <svg className="ic">
          <use href="#m-loc" />
        </svg>
      </div>
    </>
  );
}

export function PreviewTag() {
  return (
    <>
      <div className="tag mk" id="tag" aria-hidden="true">
        <div className="r">
          <span id="tagRef">
            {"REF"}
          </span>
          <svg className="ic" id="tagMark">
            <use href="#m-ref" />
          </svg>
        </div>
        <div className="tag-m" id="tagM">
          <video id="tagV" muted autoPlay loop playsInline preload="auto" />
          <svg className="tag-ph">
            <use id="tagPh" href="#m-ref" />
          </svg>
          <span className="tag-l">
            {"PREVIEW · LOOP"}
          </span>
        </div>
        <div className="nm" id="tagName">
          {"PROJECT"}
        </div>
        <p className="tag-d" id="tagDesc" />
        <div className="r tag-f">
          <span id="tagYear">
            {"2026"}
          </span>
          <span id="tagRole">
            {"SELECTED WORK"}
          </span>
        </div>
      </div>
    </>
  );
}
