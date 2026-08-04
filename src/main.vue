<script setup>
import { ref, computed, onMounted } from "vue";

// Step tracking: 1, 2, or 3
const currentStep = ref(1);
const transitionName = ref("slide-left");

// Selections State
const selectedTopic = ref(null);
const selectedTeamSize = ref(null);
const selectedRole = ref(null);
const emailInput = ref("");
const targetElement = ref(null);

const scrollToSection = () => {
  targetElement.value?.scrollIntoView({ behavior: "smooth" });
};

// Intersection Observer for scroll animations (using onMounted for Vue 3 Lifecycle)
onMounted(() => {
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.12,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll(".animate-on-scroll").forEach((el) => {
    observer.observe(el);
  });
});

// Step Navigation Handlers with Animation Direction
function selectTopic(topicName) {
  selectedTopic.value = topicName;
  transitionName.value = "slide-left";
  currentStep.value = 2;
}

function handleContinueToStep3() {
  if (selectedTeamSize.value && selectedRole.value) {
    transitionName.value = "slide-left";
    currentStep.value = 3;
  }
}

function goBack() {
  if (currentStep.value > 1) {
    transitionName.value = "slide-right";
    currentStep.value -= 1;
  }
}

// Summary String for Step 3
const selectionSummary = computed(() => {
  const topic = selectedTopic.value || "Macro Foundations";
  const size = selectedTeamSize.value || "1–5 people";
  const role = selectedRole.value || "L&D / HR";
  return `${topic} · ${size} · ${role}`;
});

// Interactive Chart Data & Paths
const chartData = ref([
  { label: "New\nAnalyst\nHires", score: 38, color: "#137a7f", x: 50 },
  { label: "Mid-Level\nFinance", score: 54, color: "#138a92", x: 150 },
  { label: "Senior\nManagers", score: 61, color: "#1a757b", x: 250 },
  { label: "CFA\nCandidates", score: 72, color: "#c39b46", x: 350 },
  { label: "Post-Econ\nUsers", score: 91, color: "#d8b056", x: 450 },
]);

// Map score (0 to 100) to Y coordinate in SVG
function getY(score) {
  const chartMinY = 180;
  const chartMaxY = 30;
  return chartMinY - (score / 100) * (chartMinY - chartMaxY);
}

// Smooth cubic bezier curve through data points
const smoothCurvePath = computed(() => {
  const pts = chartData.value.map((d) => ({ x: d.x, y: getY(d.score) }));
  let path = `M ${pts[0].x} ${pts[0].y}`;

  for (let i = 0; i < pts.length - 1; i++) {
    const curr = pts[i];
    const next = pts[i + 1];
    const cp1x = curr.x + (next.x - curr.x) / 2;
    const cp1y = curr.y;
    const cp2x = curr.x + (next.x - curr.x) / 2;
    const cp2y = next.y;

    path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${next.x} ${next.y}`;
  }
  return path;
});

// Gradient fill area under curve
const areaPath = computed(() => {
  const firstX = chartData.value[0].x;
  const lastX = chartData.value[chartData.value.length - 1].x;
  const bottomY = 200;
  return `${smoothCurvePath.value} L ${lastX} ${bottomY} L ${firstX} ${bottomY} Z`;
});

function handleSubmit() {
  alert(
    `Curriculum requested for: ${emailInput.value}\nSelections: ${selectionSummary.value}`,
  );
}

// Player State & Interactive Handlers
const isPlaying = ref(false);
const currentTime = ref("5:12");
const totalTime = ref("14:32");
const progressPercent = ref(36);
const playbackSpeed = ref("1.25×");
const unlockEmail = ref("");

const chapters = ref([
  { time: "0:00", title: "Supply & Demand Foundations", active: false },
  { time: "3:24", title: "Price Elasticity Mechanics", active: true },
  { time: "7:10", title: "Consumer Surplus Derivation", active: false },
  { time: "11:45", title: "Market Equilibrium Shifts", active: false },
]);

function togglePlay() {
  isPlaying.value = !isPlaying.value;
}

function selectChapter(index) {
  chapters.value.forEach((chap, i) => {
    chap.active = i === index;
  });
  currentTime.value = chapters.value[index].time;
}

function cycleSpeed() {
  const speeds = ["1.0×", "1.25×", "1.5×", "2.0×"];
  const currentIndex = speeds.indexOf(playbackSpeed.value);
  playbackSpeed.value = speeds[(currentIndex + 1) % speeds.length];
}

function handleUnlockLesson() {
  if (unlockEmail.value) {
    alert(`Full Price Elasticity module unlocked for: ${unlockEmail.value}`);
    unlockEmail.value = "";
  }
}
</script>

<template>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&display=swap"
    rel="stylesheet"
  />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Fraunces:ital,opsz,wght@0,9..144,100..900;1,9..144,100..900&family=Gochi+Hand&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&family=Manrope:wght@200..800&family=Montserrat:ital,wght@0,100..900;1,100..900&family=Permanent+Marker&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&family=Roboto:ital,wght@0,100..900;1,100..900&display=swap"
    rel="stylesheet"
  />

  <div class="mainContainer">
    <!-- Navbar -->
    <div class="navBar">
      <div class="logoContainer">
        <img src="/Econ.png" alt="Econ Logo" />
        <label>Econ</label>
      </div>
      <button @click="scrollToSection">Build Your Curriculum</button>
    </div>

    <!-- Hero Section -->
    <div class="hero">
      <span class="heroSpan">Economics · Mastered in Modules</span>
      <h1>One concept. <span class="h1Span">Fifteen minutes.</span></h1>
      <p class="heroDesc" ref="targetElement">
        Studio-produced economics video lessons for analyst onboarding, flipped
        classrooms, and CFA prep. Macro, micro, and policy — explained without
        the textbook fog.
      </p>

      <div class="cards">
        <!-- Left Side Cards -->
        <div class="cardsLeft">
          <div class="cardLeftOne">
            <p>📈</p>
            <span>IS-LM</span>
            <p>Module 12</p>
          </div>
          <div class="cardLeftTwo">
            <p>⚖️</p>
            <span>Elasticity</span>
            <p>Module 4</p>
          </div>
        </div>

        <!-- Center Card (Multi-Step Form) -->
        <div class="cardCenter">
          <div class="form">
            <!-- Stepper Progress Header -->
            <div class="stepperHeader">
              <div
                class="stepItem"
                :class="{
                  active: currentStep === 1,
                  completed: currentStep > 1,
                }"
              >
                <span class="stepBadge">
                  <svg
                    v-if="currentStep > 1"
                    xmlns="http://www.w3.org/2000/svg"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="3"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <template v-else>1</template>
                </span>
                <span class="stepLabel">TOPIC</span>
              </div>
              <div class="stepDivider"></div>

              <div
                class="stepItem"
                :class="{
                  active: currentStep === 2,
                  completed: currentStep > 2,
                }"
              >
                <span class="stepBadge">
                  <svg
                    v-if="currentStep > 2"
                    xmlns="http://www.w3.org/2000/svg"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="3"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <template v-else>2</template>
                </span>
                <span class="stepLabel">TEAM</span>
              </div>
              <div class="stepDivider"></div>

              <div class="stepItem" :class="{ active: currentStep === 3 }">
                <span class="stepBadge">3</span>
                <span class="stepLabel">ACCESS</span>
              </div>
            </div>

            <!-- Back Button -->
            <button v-if="currentStep > 1" class="backBtn" @click="goBack">
              ← Back
            </button>

            <!-- Animated Step Container -->
            <div class="stepContentWrapper">
              <Transition :name="transitionName" mode="out-in">
                <!-- STEP 1: TOPIC SELECTION -->
                <div v-if="currentStep === 1" key="step1" class="stepView">
                  <h2>What does your team need to understand?</h2>
                  <p class="formp">
                    Select a track to build your custom curriculum.
                  </p>

                  <div class="formBtnContainer">
                    <button @click="selectTopic('Macro Foundations')">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="currentColor"
                        width="20"
                        height="20"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"
                        ></path>
                      </svg>
                      <div class="textBtn">
                        <p class="upperTextBtn">Macro Foundations</p>
                        <p>GDP, monetary policy, IS-LM, business cycles</p>
                      </div>
                      <span class="arrowIcon">›</span>
                    </button>

                    <button @click="selectTopic('Micro Mechanics')">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="currentColor"
                        width="20"
                        height="20"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"
                        ></path>
                      </svg>
                      <div class="textBtn">
                        <p class="upperTextBtn">Micro Mechanics</p>
                        <p>
                          Elasticity, market structure, game theory, welfare
                        </p>
                      </div>
                      <span class="arrowIcon">›</span>
                    </button>

                    <button @click="selectTopic('Applied Policy')">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="currentColor"
                        width="20"
                        height="20"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
                        ></path>
                      </svg>
                      <div class="textBtn">
                        <p class="upperTextBtn">Applied Policy</p>
                        <p>Fiscal policy, trade theory, regulatory economics</p>
                      </div>
                      <span class="arrowIcon">›</span>
                    </button>
                  </div>
                </div>

                <!-- STEP 2: TEAM SELECTION -->
                <div v-else-if="currentStep === 2" key="step2" class="stepView">
                  <h2>Tell us about your team</h2>
                  <p class="formp">
                    We'll tailor the curriculum density and pacing.
                  </p>

                  <div class="firstRowBtns">
                    <span>Team size</span>
                    <div class="firstRowBtnContainer">
                      <button
                        v-for="size in ['1–5', '6–25', '26–100', '100+']"
                        :key="size"
                        @click="selectedTeamSize = size"
                        :class="{ 'btn-color': selectedTeamSize === size }"
                      >
                        {{ size }}
                      </button>
                    </div>
                  </div>

                  <div class="seconedRowBtns">
                    <span>Your role</span>
                    <div class="seconedRowBtnContainer">
                      <button
                        v-for="role in [
                          'L&D / HR',
                          'Finance Analyst',
                          'University Faculty',
                          'CFA Candidate',
                          'Other',
                        ]"
                        :key="role"
                        @click="selectedRole = role"
                        :class="{ 'btn-color': selectedRole === role }"
                      >
                        {{ role }}
                      </button>
                    </div>
                    <div class="continueContainer">
                      <button
                        class="goldSubmitBtn"
                        :disabled="!selectedTeamSize || !selectedRole"
                        @click="handleContinueToStep3"
                      >
                        Continue →
                      </button>
                    </div>
                  </div>
                </div>

                <!-- STEP 3: ACCESS FORM -->
                <div v-else-if="currentStep === 3" key="step3" class="stepView">
                  <h2>Where should we send your curriculum?</h2>
                  <p class="formp">
                    We'll generate a custom track based on your selections.
                  </p>

                  <div class="summaryTag">
                    <span class="checkIcon">✓</span>
                    <span>{{ selectionSummary }}</span>
                  </div>

                  <div class="emailInputContainer">
                    <input
                      type="email"
                      v-model="emailInput"
                      placeholder="Work email address"
                      required
                    />
                  </div>

                  <div class="continueContainer">
                    <button class="goldSubmitBtn" @click="handleSubmit">
                      Build My Curriculum →
                    </button>
                  </div>

                  <p class="disclaimerText">
                    No credit card required. First module unlocked instantly.
                  </p>
                </div>
              </Transition>
            </div>
          </div>
        </div>

        <!-- Right Side Cards -->
        <div class="cardsRight">
          <div class="cardRightOne">
            <span>91%</span>
            <p>completion rate</p>
          </div>
          <div class="cardRightTwo">
            <span>+47pt</span>
            <p>assessment lift</p>
          </div>
        </div>
      </div>
    </div>

    <div class="spokeOne">
      <div class="leftSpoke animate-on-scroll">
        <span class="spoke01"> Spoke 01 — The Knowledge Gap</span>
        <h2>
          The average Fortune 500 new hire scores <span>38 out of 100</span> on
          an economics literacy benchmark.
        </h2>
        <p>
          That gap costs firms an average of $340,000 per year in misread
          signals, poor pricing decisions, and macro blind spots — before a
          single bad trade is made.
        </p>
        <div class="spokeOneCards">
          <div class="spokeCardOne">
            <span>62%</span>
            <p>avg. literacy score</p>
          </div>
          <div class="spokeCardTwo">
            <span>$340k</span>
            <p>annual cost per team</p>
          </div>
          <div class="spokeCardThree">
            <span>47d</span>
            <p>avg. onboarding gap</p>
          </div>
        </div>
      </div>
      <div class="rightSpoke animate-on-scroll">
        <div class="chart-card">
          <h3 class="chart-title">ECONOMICS LITERACY SCORE / 100</h3>

          <div class="graph-wrapper">
            <svg viewBox="0 0 500 280" class="svg-chart">
              <defs>
                <!-- Area Gradient Fill -->
                <linearGradient id="areaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stop-color="#14919b" stop-opacity="0.35" />
                  <stop offset="70%" stop-color="#14919b" stop-opacity="0.05" />
                  <stop offset="100%" stop-color="#14919b" stop-opacity="0" />
                </linearGradient>

                <!-- Line Gradient -->
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="#14919b" />
                  <stop offset="50%" stop-color="#84a667" />
                  <stop offset="100%" stop-color="#e8c06a" />
                </linearGradient>
              </defs>

              <!-- 1. Gradient Area Fill -->
              <path :d="areaPath" fill="url(#areaGrad)" />

              <!-- 2. Smooth Curve Line -->
              <path
                :d="smoothCurvePath"
                fill="none"
                stroke="url(#lineGrad)"
                stroke-width="3"
                stroke-linecap="round"
              />

              <!-- 3. Bars Rendered Directly on Grid Points -->
              <g v-for="(item, i) in chartData" :key="'bar-' + i">
                <!-- Bar Fill -->
                <rect
                  :x="item.x - 28"
                  :y="getY(item.score) + 24"
                  width="56"
                  :height="Math.max(0, 200 - (getY(item.score) + 24))"
                  rx="8"
                  ry="8"
                  :fill="item.color"
                />

                <!-- Score Value (Floating above bar & below curve node) -->
                <text
                  :x="item.x"
                  :y="getY(item.score) + 16"
                  text-anchor="middle"
                  font-size="14"
                  font-weight="700"
                  :fill="item.score >= 70 ? '#e8c06a' : '#14919b'"
                  font-family="'DM Sans', sans-serif"
                >
                  {{ item.score }}
                </text>

                <!-- Glowing Node on Curve Line -->
                <circle
                  :cx="item.x"
                  :cy="getY(item.score)"
                  r="4.5"
                  :fill="i === 0 ? '#14919b' : '#e8c06a'"
                  stroke="#0d1b2a"
                  stroke-width="1.5"
                />

                <!-- Multi-line Labels below Bar -->
                <text
                  :x="item.x"
                  y="222"
                  text-anchor="middle"
                  fill="rgba(247, 249, 250, 0.5)"
                  font-size="11"
                  font-weight="500"
                  font-family="'DM Sans', sans-serif"
                >
                  <tspan
                    v-for="(line, lIdx) in item.label.split('\n')"
                    :key="lIdx"
                    :x="item.x"
                    :dy="lIdx === 0 ? 0 : 14"
                  >
                    {{ line }}
                  </tspan>
                </text>
              </g>
            </svg>
          </div>
          <span class="chart-footer">
            Source: Econ Benchmark Study, n=2,400 finance professionals, 2025
          </span>
        </div>
      </div>
    </div>

    <!-- Spoke 02 Section -->
    <div class="spokeTwo animate-on-scroll">
      <div class="spokeTwoLeft">
        <span>Spoke 02 — Inside a Lesson</span>
        <h2>Fifteen minutes. One concept. Zero ambiguity.</h2>
        <p>
          Each module opens with a real-world scenario — a central bank
          decision, a pricing anomaly, a tariff dispute — then builds the theory
          from first principles. No textbook fog. No 90-slide decks.
        </p>
        <div class="spokeTwoCards">
          <div class="spokeTwoCardOne">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              width="16"
              height="16"
              style="color: #14919b"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              ></path>
            </svg>
            <div class="spokeTwoCardText">
              <span>14m 32s</span>
              <p>Duration</p>
            </div>
          </div>
          <div class="spokeTwoCardTwo">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              width="16"
              height="16"
              style="color: #14919b"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"
              ></path>
            </svg>
            <div class="spokeTwoCardText">
              <span>Micro 101</span>
              <p>Module</p>
            </div>
          </div>
          <div class="spokeTwoCardThree">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              width="16"
              height="16"
              style="color: #14919b"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"
              ></path>
            </svg>
            <div class="spokeTwoCardText">
              <span>Foundational</span>
              <p>Level</p>
            </div>
          </div>
          <div class="spokeTwoCardFour">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              width="16"
              height="16"
              style="color: #14919b"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
              ></path>
            </svg>
            <div class="spokeTwoCardText">
              <span>4.9 / 5</span>
              <p>Rating</p>
            </div>
          </div>
        </div>
        <div class="subsCard">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            width="16"
            height="16"
            style="color: #d4a843"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M13.5 10.5V6.75a4.5 4.5 0 1 1 9 0v3.75M3.75 21.75h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H3.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"
            ></path>
          </svg>
          <span>Unlock this lesson free</span>
          <p>
            Enter your work email and job title for instant access to the full
            Price Elasticity module.
          </p>
          <div class="subsInput">
            <input type="text" placeholder="you@company.com" />
            <button type="submit">Unlock</button>
          </div>
        </div>
      </div>

      <!-- Spoke 02 Right Side Video Player Card -->
      <div class="player-card">
        <!-- Video Display Area -->
        <div class="player-view">
          <div class="player-badge">Price Elasticity — Chapter 2</div>

          <div class="diagram-preview">
            <svg viewBox="0 0 600 400" class="diagram-svg">
              <path
                d="M 80 50 V 320 H 520"
                stroke="rgba(255,255,255,0.25)"
                stroke-width="2"
                fill="none"
              />
              <text
                x="70"
                y="45"
                fill="rgba(255,255,255,0.5)"
                font-size="14"
                text-anchor="end"
              >
                Price
              </text>
              <text x="530" y="325" fill="rgba(255,255,255,0.5)" font-size="14">
                Quantity Q
              </text>

              <line
                x1="80"
                y1="180"
                x2="280"
                y2="180"
                stroke="rgba(255,255,255,0.2)"
                stroke-dasharray="4 4"
              />
              <line
                x1="280"
                y1="180"
                x2="280"
                y2="320"
                stroke="rgba(255,255,255,0.2)"
                stroke-dasharray="4 4"
              />
              <text x="65" y="185" fill="rgba(255,255,255,0.5)" font-size="14">
                P*
              </text>
              <text x="270" y="340" fill="rgba(255,255,255,0.5)" font-size="14">
                Q*
              </text>
              <text x="290" y="340" fill="rgba(255,255,255,0.5)" font-size="14">
                S*
              </text>

              <line
                x1="100"
                y1="300"
                x2="480"
                y2="80"
                stroke="rgba(255,255,255,0.3)"
                stroke-width="2"
              />
              <text x="485" y="85" fill="rgba(255,255,255,0.4)" font-size="14">
                S
              </text>

              <line
                x1="120"
                y1="100"
                x2="440"
                y2="280"
                stroke="rgba(255,255,255,0.3)"
                stroke-width="2"
              />
              <text x="380" y="275" fill="rgba(255,255,255,0.4)" font-size="14">
                Demand
              </text>

              <text x="360" y="70" fill="rgba(255,255,255,0.4)" font-size="13">
                Elastic Demand [Ed] > 1
              </text>
              <text x="410" y="200" fill="rgba(255,255,255,0.4)" font-size="13">
                Inelastic Demand [Ed] &lt; 1
              </text>
            </svg>
          </div>

          <!-- Center Play Overlay Button -->
          <button
            class="play-trigger"
            aria-label="Play Video"
            @click="togglePlay"
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
              <polygon points="6,3 20,12 6,21"></polygon>
            </svg>
          </button>
        </div>

        <!-- Player Controls Section -->
        <div class="player-controls">
          <div class="progress-bar-bg" @click="progressPercent = 50">
            <div
              class="progress-bar-fill"
              :style="{ width: progressPercent + '%' }"
            >
              <div class="progress-scrubber"></div>
            </div>
          </div>

          <div class="controls-row">
            <div class="controls-left">
              <button
                class="icon-btn"
                aria-label="Play/Pause"
                @click="togglePlay"
              >
                <svg
                  viewBox="0 0 24 24"
                  class="icon"
                  width="16"
                  height="16"
                  fill="currentColor"
                >
                  <polygon points="6,3 20,12 6,21" v-if="!isPlaying"></polygon>
                  <rect x="6" y="4" width="4" height="16" v-else></rect>
                  <rect
                    x="14"
                    y="4"
                    width="4"
                    height="16"
                    v-if="isPlaying"
                  ></rect>
                </svg>
              </button>
              <span class="time-display"
                >{{ currentTime }} / {{ totalTime }}</span
              >
            </div>

            <div class="controls-right">
              <button class="speed-btn" @click="cycleSpeed">
                {{ playbackSpeed }}
              </button>
              <button class="icon-btn" aria-label="Volume">
                <svg
                  viewBox="0 0 24 24"
                  class="icon"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Chapter List -->
        <div class="chapters-list">
          <div
            v-for="(chapter, index) in chapters"
            :key="index"
            class="chapter-item"
            :class="{ active: chapter.active }"
            @click="selectChapter(index)"
          >
            <span class="chapter-time">{{ chapter.time }}</span>
            <span class="chapter-title">{{ chapter.title }}</span>
            <span v-if="chapter.active" class="active-dot"></span>
          </div>
        </div>
      </div>
    </div>
    <div class="spokeThree animate-on-scroll">
      <div class="spokeThreeLeft">
        <span>Spoke 03 — Curriculum Map</span>
        <h2>A skill tree, not a syllabus.</h2>
        <p>
          Every module unlocks the next. Build from fundamentals to applied
          policy without the dead weight of a full semester curriculum.
        </p>
        <div class="spokeThreeBtns">
          <span>Pre-built tracks</span>
          <button>
            <div
              class="gold-icon w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
              style="background: #d4a84320; border: 1px solid #d4a84340"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                aria-hidden="true"
                data-slot="icon"
                width="16"
                height="16"
                class=" "
                style="color: #d4a843"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M16.5 18.75h-9m9 0a3 3 0 0 1 3 3h-15a3 3 0 0 1 3-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 0 1-.982-3.172M9.497 14.25a7.454 7.454 0 0 0 .981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 0 0 7.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 0 0 2.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 0 1 2.916.52 6.003 6.003 0 0 1-5.395 4.972m0 0a6.726 6.726 0 0 1-2.749 1.35m0 0a6.772 6.772 0 0 1-3.044 0"
                ></path>
              </svg>
            </div>
            <div class="spoke3BtnText">
              <span>CFA Prep Track</span>
              <p>22 modules · 5.5h</p>
            </div>
          </button>
          <button>
            <div
              class="blue-icon w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
              style="background: #14919b20; border: 1px solid #14919b40"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                aria-hidden="true"
                data-slot="icon"
                width="16"
                height="16"
                class=" "
                style="color: #14919b"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z"
                ></path>
              </svg>
            </div>
            <div class="spoke3BtnText">
              <span>Analyst Onboarding</span>
              <p>18 modules · 4.5h</p>
            </div>
          </button>
          <button>
            <div
              class="blue-icon w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
              style="background: #0d737720; border: 1px solid #0d737740"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                aria-hidden="true"
                data-slot="icon"
                width="16"
                height="16"
                class=" "
                style="color: #0d7377"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"
                ></path>
              </svg>
            </div>
            <div class="spoke3BtnText">
              <span>Flipped Classroom</span>
              <p>14 modules · 3.5h</p>
            </div>
          </button>
        </div>
      </div>

      <!-- Skill Tree Canvas Visualizer -->
      <div class="skill-tree-container">
        <!-- Level Tabs -->
        <div class="tree-tabs">
          <button class="tree-tab active-cyan">FOUNDATION</button>
          <button class="tree-tab active-gold">INTERMEDIATE</button>
          <button class="tree-tab">ADVANCED</button>
        </div>

        <!-- Tree Node Area -->
        <div class="tree-graph">
          <!-- Root Node -->
          <div class="tree-row">
            <div class="tree-card cyan-highlight">
              <h3>Econ Fundamentals</h3>
              <p>6 modules</p>
            </div>
          </div>

          <!-- Connecting Lines (SVG Curved Dashed Path) -->
          <div class="tree-connectors">
            <svg viewBox="0 0 600 50" preserveAspectRatio="none">
              <path
                d="M 300 0 C 300 35, 150 15, 150 50 M 300 0 C 300 35, 450 15, 450 50"
                stroke="#1b4d54"
                stroke-dasharray="4 4"
                stroke-width="2"
                fill="none"
              />
            </svg>
          </div>

          <!-- Branch Level 1 -->
          <div class="tree-row row-double">
            <div class="tree-card cyan-highlight">
              <h3>Micro Mechanics</h3>
              <p>8 modules</p>
            </div>
            <div class="tree-card cyan-highlight">
              <h3>Macro Foundations</h3>
              <p>7 modules</p>
            </div>
          </div>

          <!-- Branch Level 2 (Locked items) -->
          <div class="tree-row row-quad">
            <!-- Card 1 -->
            <div class="tree-card dark-cyan-card">
              <svg
                class="lock-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
              <h3>Game Theory</h3>
              <p>5m</p>
            </div>

            <!-- Card 2 -->
            <div class="tree-card dark-cyan-card">
              <svg
                class="lock-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
              <h3>Market Structures</h3>
              <p>6m</p>
            </div>

            <!-- Card 3 -->
            <div class="tree-card dark-gold-card">
              <svg
                class="lock-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
              <h3>IS-LM Framework</h3>
              <p>5m</p>
            </div>

            <!-- Card 4 -->
            <div class="tree-card dark-gold-card">
              <svg
                class="lock-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
              <h3>Fiscal & Monetary Policy</h3>
              <p>7m</p>
            </div>
          </div>
        </div>

        <!-- Tree Footer Bar -->
        <div class="tree-footer">
          <div class="footer-stats">
            <span class="dot"></span>
            47 total modules · 340+ learners
          </div>
          <div class="footer-callout">More coming Q3 2026</div>
        </div>
      </div>
    </div>
    <div class="spokeFour animate-on-scroll">
      <span>Spoke 04 — Proof of Impact</span>
      <h2>The numbers from six pilot cohorts.</h2>
      <p>
        Tracked across 340 learners at five institutions from Q3 2024 to Q1
        2025.
      </p>
      <div class="spokeFourCards">
        <div class="spokeFourStats">
          <div class="spokeFourCardOne">
            <h2>91%</h2>
            <span>avg. module completion rate</span>
            <p>vs. 34% industry average for online courses</p>
          </div>
          <div class="spokeFourCardTwo">
            <h2>47pt</h2>
            <span>avg. post-assessment lift</span>
            <p>Pre: 38 → Post: 85 on standardized benchmark</p>
          </div>
          <div class="spokeFourCardThree">
            <h2>3.4×</h2>
            <span>faster analyst ramp time</span>
            <p>Measured across 6 pilot cohorts, 2024–2025</p>
          </div>
        </div>
        <div class="assessment-card">
          <div class="card-header">
            PRE &rarr; POST ASSESSMENT SCORES BY TRACK
          </div>

          <div class="track-list">
            <!-- Track 1: Macro Foundations -->
            <div class="track-item">
              <div class="track-info">
                <span class="track-title">Macro Foundations</span>
                <div class="track-scores">
                  <span class="pre-score">Pre: 36</span>
                  <span class="arrow">&rarr;</span>
                  <span class="post-score cyan-text">Post: 84</span>
                </div>
              </div>
              <div class="bar-container">
                <!-- Pre-bar (darker cyan) width: 36%, Post-bar (brighter cyan) width: 84% -->
                <div class="bar-fill cyan-fill" style="width: 84%">
                  <!-- <div
                    class="bar-pre cyan-pre-fill"
                    style="width: 42.85%"
                  ></div> -->
                  <!-- (36/84)*100% -->
                </div>
              </div>
            </div>

            <!-- Track 2: Micro Mechanics -->
            <div class="track-item">
              <div class="track-info">
                <span class="track-title">Micro Mechanics</span>
                <div class="track-scores">
                  <span class="pre-score">Pre: 41</span>
                  <span class="arrow">&rarr;</span>
                  <span class="post-score cyan-text">Post: 88</span>
                </div>
              </div>
              <div class="bar-container">
                <!-- Pre-bar width: 41%, Post-bar width: 88% -->
                <div class="bar-fill cyan-fill" style="width: 88%">
                  <!-- <div
                    class="bar-pre cyan-pre-fill"
                    style="width: 46.59%"
                  ></div> -->
                  <!-- (41/88)*100% -->
                </div>
              </div>
            </div>

            <!-- Track 3: Applied Policy -->
            <div class="track-item">
              <div class="track-info">
                <span class="track-title">Applied Policy</span>
                <div class="track-scores">
                  <span class="pre-score">Pre: 38</span>
                  <span class="arrow">&rarr;</span>
                  <span class="post-score gold-text">Post: 83</span>
                </div>
              </div>
              <div class="bar-container">
                <!-- Pre-bar width: 38%, Post-bar width: 83% -->
                <div class="bar-fill gold-fill" style="width: 83%">
                  <!-- <div
                    class="bar-pre gold-pre-fill"
                    style="width: 45.78%"
                  ></div> -->
                  <!-- (38/83)*100% -->
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="review">
          <div class="firstReview">
            <span class="lift">+52pt assessment lift</span>
            <p>
              "We replaced a three-day onboarding bootcamp with Econ's Analyst
              track. Our new hires arrived at their desks already fluent in
              IS-LM. The pre/post scores didn't lie."
            </p>
            <span class="marcus">Marcus Chen</span>
            <p class="marDesc">Head of L&D, Verimont Capital</p>
          </div>
          <div class="seconedReview">
            <span class="lift">+44pt assessment lift</span>
            <p>
              "I used the Applied Policy track to flip my undergraduate macro
              course. Students came to lecture having already wrestled with the
              model. Office hours became real conversations."
            </p>
            <span class="Dr"> Dr. Priya Nair </span>
            <p class="marDesc">Adjunct Professor, Columbia SIPA</p>
          </div>
        </div>
      </div>
    </div>
    <section class="spoke-cta-section animate-on-scroll">
      <!-- Top Tagline -->
      <div class="spoke-tag">
        <span class="tag-line"></span>
        <span class="tag-text">SPOKE 05 — START LEARNING</span>
        <span class="tag-line"></span>
      </div>

      <!-- Main Headline -->
      <h2 class="cta-heading">
        The deficit doesn't fix itself.<br />
        <span class="gold-text">Fifteen minutes does.</span>
      </h2>

      <!-- Subtitle -->
      <p class="cta-subheading">
        Your next analyst cohort starts in weeks. Build a curriculum today —<br />
        they'll arrive with the framework already loaded.
      </p>

      <!-- CTA Buttons -->
      <div class="cta-buttons">
        <a class="btn btn-primary">
          <!-- Graduation Cap Icon -->
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
            <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
          </svg>
          <span>Build Your Curriculum</span>
        </a>

        <a class="btn btn-secondary">
          <!-- Play Icon -->
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <polygon points="5 3 19 12 5 21 5 3"></polygon>
          </svg>
          <span>Watch a Free Lesson</span>
        </a>
      </div>

      <!-- Trust Badges / Value Props -->
      <div class="cta-features">
        <div class="feature-item">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          <span>No credit card required</span>
        </div>

        <div class="feature-item">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 16 14"></polyline>
          </svg>
          <span>First module in 2 minutes</span>
        </div>

        <div class="feature-item">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          </svg>
          <span>340+ learners enrolled</span>
        </div>

        <div class="feature-item">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <polygon
              points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
            ></polygon>
          </svg>
          <span>4.9 avg. lesson rating</span>
        </div>
      </div>

      <!-- Faded Background Watermark Text -->
      <div class="watermark-text" aria-hidden="true">ECON</div>
    </section>
  </div>
</template>

<style>
*,
*::before,
*::after {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  padding: 0;
  overflow-x: hidden;
  background: #0f1b2b;
}

body {
  min-height: 100vh;
}
</style>

<style scoped>
@keyframes pulseGold {
  from {
    box-shadow: 0 0 0 0 rgba(212, 168, 67, 0.3);
  }
  to {
    box-shadow: 0 0 0 12px transparent;
  }
}

@keyframes appear {
  from {
    opacity: 0;
    backdrop-filter: blur(20px);
    transform: translateY(-40px);
  }
  to {
    opacity: 1;
    transform: translateY(0px);
  }
}

.animate-on-scroll {
  opacity: 0;
}

.animate-on-scroll.is-visible {
  animation: appear 1s ease forwards;
  opacity: 1;
}

.mainContainer {
  background: linear-gradient(160deg, #0f1b2b 0%, #1b2a3d 50%, #0d2535 100%);
  min-height: 100vh;
  width: 100%;
}

.navBar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: rgba(15, 27, 43, 0.9);
  padding: 15px 30px;
  position: sticky;
  top: 0;
  backdrop-filter: blur(24px);
  z-index: 1000;
}

.navBar button {
  background-color: #e8c06a;
  border-radius: 16px;
  border: none;
  font-family: "DM Sans", sans-serif;
  font-weight: 700;
  letter-spacing: 0.04em;
  transition: ease 0.2s;
  color: #1b2a3d;
  animation: pulseGold 3s ease-in-out infinite;
  padding: 0.5rem 1.25rem;
  cursor: pointer;
}

.navBar button:hover {
  transform: translateY(-1px);
  filter: brightness(1.05);
}

.navBar img {
  width: 28px;
  margin-right: 8px;
}

.logoContainer {
  display: flex;
  align-items: center;
}

.logoContainer label {
  font-family: "DM Sans", sans-serif;
  font-weight: 700;
  font-size: 1.25rem;
  color: #ffffff;
}

.hero {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  padding-top: 2rem;
}

.heroSpan {
  font-family: "DM Sans", sans-serif;
  color: #14919b;
  letter-spacing: 0.2em;
  font-size: 0.85rem;
  font-weight: 700;
  animation: appear 1s ease;
  animation-delay: 0.14s;
}

.hero h1 {
  display: flex;
  flex-direction: column;
  font-size: 7vw;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: #f7f9fa;
  text-align: center;
  margin: 10px 0;
  animation: appear 1s ease;
  animation-delay: 0.18s;
}

.h1Span {
  background: linear-gradient(90deg, #d4a843 0, #e8c06a 40%, #d4a843 80%);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
}

.heroDesc {
  font-family: "DM Sans", sans-serif;
  color: rgba(247, 249, 250, 0.55);
  max-width: 480px;
  line-height: 1.75;
  font-size: 1rem;
  text-align: center;
  margin-bottom: 2rem;
  animation: appear 1s ease;
  animation-delay: 0.22s;
}

.cards {
  display: flex;
  width: 90%;
  justify-content: space-between;
  align-items: center;
}

.cardsLeft,
.cardsRight {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.cardLeftOne,
.cardLeftTwo,
.cardRightOne,
.cardRightTwo {
  background: rgba(247, 249, 250, 0.04);
  backdrop-filter: blur(12px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  border-radius: 0.75rem;
  width: 9rem;
  padding: 0.75rem 1rem;
}

.cardLeftOne,
.cardLeftTwo {
  border: 1px solid rgba(13, 115, 119, 0.3);
}
.cardRightOne {
  border: 1px solid #d4a84340;
}
.cardRightTwo {
  border: 1px solid #14919b40;
}

.cardLeftOne p,
.cardLeftTwo p,
.cardRightOne p,
.cardRightTwo p {
  font-family: "DM Sans", sans-serif;
  color: rgba(247, 249, 250, 0.4);
  font-size: 0.75rem;
  margin: 2px 0;
}

.cardLeftOne span,
.cardLeftTwo span {
  font-family: "DM Sans", sans-serif;
  color: #f7f9fa;
  font-weight: 600;
}

.cardRightOne span {
  color: #d4a843;
  font-weight: 700;
  font-size: 1.25rem;
}
.cardRightTwo span {
  color: #14919b;
  font-weight: 700;
  font-size: 1.25rem;
}

/* Center Form Container */
.cardCenter {
  width: 540px;
}

.cardCenter.is-visible {
  animation: appear ease 1s;
}

.form {
  background-color: rgba(15, 27, 43, 0.85);
  display: flex;
  flex-direction: column;
  border: 1px solid rgba(247, 249, 250, 0.1);
  backdrop-filter: blur(20px);
  box-shadow: 0 32px 80px rgba(0, 0, 0, 0.4);
  border-radius: 16px;
  padding: 2.5rem;
  position: relative;
  overflow: hidden;
  margin-bottom: 80px;
  animation: appear 1s ease;
  animation-delay: 0.28s;
}

/* Stepper Header */
.stepperHeader {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-bottom: 24px;
}

.stepItem {
  display: flex;
  align-items: center;
  gap: 8px;
  opacity: 0.4;
  transition: opacity 0.3s ease;
}

.stepItem.active,
.stepItem.completed {
  opacity: 1;
}

.stepBadge {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: rgba(247, 249, 250, 0.1);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 700;
  transition: all 0.3s ease;
}

.stepItem.active .stepBadge {
  background: #d4a843;
  color: #0f1b2b;
}

.stepItem.completed .stepBadge {
  background: #14919b;
  color: #fff;
}

.stepLabel {
  font-family: "DM Sans", sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #f7f9fa;
}

.stepDivider {
  width: 30px;
  height: 1px;
  background: rgba(247, 249, 250, 0.15);
}

.backBtn {
  position: absolute;
  top: 25px;
  left: 25px;
  background: transparent;
  border: none;
  color: rgba(247, 249, 250, 0.5);
  font-size: 0.85rem;
  cursor: pointer;
  z-index: 10;
  transition: color 0.2s ease;
}

.backBtn:hover {
  color: #ffffff;
}

/* Wrapper to hold animated views */
.stepContentWrapper {
  position: relative;
  width: 100%;
}

/* STEP TRANSITION ANIMATIONS */

.slide-left-enter-active,
.slide-left-leave-active {
  transition: all 0.35s cubic-bezier(0.25, 1, 0.5, 1);
}

.slide-left-enter-from {
  opacity: 0;
  transform: translateX(40px);
}

.slide-left-leave-to {
  opacity: 0;
  transform: translateX(-40px);
}

.slide-right-enter-active,
.slide-right-leave-active {
  transition: all 0.35s cubic-bezier(0.25, 1, 0.5, 1);
}

.slide-right-enter-from {
  opacity: 0;
  transform: translateX(-40px);
}

.slide-right-leave-to {
  opacity: 0;
  transform: translateX(40px);
}

/* Step Content Styling */
.stepView h2 {
  text-align: center;
  font-size: 1.5rem;
  font-weight: 600;
  color: #f7f9fa;
  font-family: "DM Sans", sans-serif;
  margin-bottom: 6px;
}

.formp {
  font-family: "DM Sans", sans-serif;
  color: rgba(247, 249, 250, 0.5);
  font-size: 0.875rem;
  text-align: center;
  margin-bottom: 24px;
}

/* Step 1 Options */
.formBtnContainer {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.formBtnContainer button {
  display: flex;
  align-items: center;
  padding: 1rem;
  width: 100%;
  border-radius: 12px;
  cursor: pointer;
  background: rgba(247, 249, 250, 0.03);
  border: 1px solid rgba(13, 115, 119, 0.3);
  transition: all 0.2s ease;
  color: #14919b;
  text-align: left;
}

.formBtnContainer button:hover {
  border-color: #14919b;
  background: rgba(20, 145, 155, 0.08);
  transform: translateY(-2px);
}

.textBtn {
  margin-left: 12px;
  flex-grow: 1;
}

.textBtn p {
  margin: 0;
  font-family: "DM Sans", sans-serif;
  color: rgba(247, 249, 250, 0.5);
  font-size: 0.8rem;
}

.textBtn .upperTextBtn {
  color: #f7f9fa;
  font-weight: 600;
  font-size: 0.95rem;
  margin-bottom: 2px;
}

.arrowIcon {
  font-size: 1.2rem;
  color: rgba(247, 249, 250, 0.3);
}

/* Step 2 Inputs */
.firstRowBtns,
.seconedRowBtns {
  margin-bottom: 20px;
}

.firstRowBtns span,
.seconedRowBtns span {
  font-family: "DM Sans", sans-serif;
  color: rgba(247, 249, 250, 0.45);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  font-weight: 600;
  font-size: 0.75rem;
}

.firstRowBtnContainer {
  display: flex;
  gap: 8px;
  margin-top: 8px;
}

.firstRowBtnContainer button {
  flex: 1;
  padding: 10px;
  border-radius: 8px;
  background: rgba(247, 249, 250, 0.04);
  border: 1px solid rgba(247, 249, 250, 0.08);
  color: rgba(247, 249, 250, 0.7);
  cursor: pointer;
  transition: all 0.2s;
}

.seconedRowBtnContainer {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
  margin-top: 8px;
  margin-bottom: 20px;
}

.seconedRowBtnContainer button {
  padding: 12px;
  border-radius: 8px;
  background: rgba(247, 249, 250, 0.04);
  border: 1px solid rgba(247, 249, 250, 0.08);
  color: rgba(247, 249, 250, 0.7);
  text-align: left;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-color {
  background: rgba(13, 115, 119, 0.25) !important;
  border: 1px solid rgb(20, 145, 155) !important;
  color: rgb(247, 249, 250) !important;
}

/* Step 3 Options */
.summaryTag {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(20, 145, 155, 0.15);
  border: 1px solid rgba(20, 145, 155, 0.4);
  padding: 12px 16px;
  border-radius: 10px;
  color: #14919b;
  font-family: "DM Sans", sans-serif;
  font-size: 0.875rem;
  margin-bottom: 20px;
}

.checkIcon {
  font-weight: bold;
}

.emailInputContainer input {
  width: 100%;
  padding: 14px 16px;
  border-radius: 10px;
  background: rgba(247, 249, 250, 0.04);
  border: 1px solid rgba(247, 249, 250, 0.15);
  color: #fff;
  font-family: "DM Sans", sans-serif;
  font-size: 0.95rem;
  box-sizing: border-box;
  margin-bottom: 20px;
}

.emailInputContainer input:focus {
  outline: none;
  border-color: #14919b;
}

.goldSubmitBtn {
  font-family: "DM Sans", sans-serif;
  background: linear-gradient(135deg, #d4a843 0, #e8c06a 100%);
  color: #1b2a3d;
  font-weight: 700;
  padding: 14px;
  border-radius: 10px;
  width: 100%;
  cursor: pointer;
  border: none;
  font-size: 0.95rem;
  transition:
    transform 0.2s ease,
    opacity 0.2s;
}

.goldSubmitBtn:hover:not(:disabled) {
  transform: translateY(-1px);
}

.goldSubmitBtn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.disclaimerText {
  text-align: center;
  color: rgba(247, 249, 250, 0.4);
  font-size: 0.75rem;
  margin-top: 14px;
  margin-bottom: 0;
  font-family: "DM Sans", sans-serif;
}

.spokeOne {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: row;
  background: #0f1b2b;
  font-family: "DM Sans", sans-serif;
  padding: 7rem 0;
}

.leftSpoke,
.rightSpoke {
  width: 50%;
}

.spoke01 {
  color: #0d7377;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
}

.spokeOne h2 {
  font-size: 4vw;
  font-weight: 600;
  color: #f7f9fa;
  line-height: 1.25;
  margin-bottom: 1.5rem;
  font-family: "Fraunces", serif;
  text-align: start;
  width: 100%;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
  margin-top: 16px;
}

.spokeOne h2 span {
  background: linear-gradient(#e8c06a 40%, #d4a843 80%);
  background-size: 200% auto;
  color: transparent;
  background-clip: text;
  -webkit-background-clip: text;
}

.spokeOne p {
  color: rgba(247, 249, 250, 0.55);
  line-height: 1.75;
  font-size: 1rem;
  margin-bottom: 2.5rem;
  width: 75%;
  text-align: start;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
}

.spokeOneCards {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  flex-direction: row;
  margin-left: 1.5rem;
  gap: 1rem;
  width: 100%;
}

.spokeCardOne,
.spokeCardTwo,
.spokeCardThree {
  background: hsla(0, 0%, 100%, 0.03);
  border: 1px solid rgba(247, 249, 250, 0.08);
  padding: 1.25rem;
  border-radius: 0.75rem;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  flex-direction: column;
  width: 20%;
  height: 15%;
  transition: all ease 0.3s;
}

.spokeCardOne:hover,
.spokeCardTwo:hover,
.spokeCardThree:hover {
  background: rgba(13, 115, 119, 0.08);
  border-color: rgba(13, 115, 119, 0.4);
}

.spokeCardOne span,
.spokeCardThree span {
  color: #d4a843;
  font-family: "Fraunces", serif;
  font-variant-numeric: tabular-nums;
  font-weight: 700;
  font-size: 1.5rem;
  line-height: 2.25rem;
  margin-bottom: 0.25rem;
}

.spokeCardTwo span {
  color: #14919b;
  font-family: "Fraunces", serif;
  font-variant-numeric: tabular-nums;
  font-weight: 700;
  font-size: 1.5rem;
  line-height: 2.25rem;
  margin-bottom: 0.25rem;
}

.spokeCardOne p,
.spokeCardTwo p,
.spokeCardThree p {
  width: 100%;
  font-size: 0.75rem;
  line-height: 1rem;
  color: rgba(247, 249, 250, 0.45);
  padding: 0;
  margin: 0;
}

.chart-card {
  background: rgba(247, 249, 250, 0.03);
  border: 1px solid rgba(247, 249, 250, 0.07);
  border-radius: 1rem;
  padding: 2rem;
  width: 100%;
  max-width: 620px;
  font-family: "DM Sans", sans-serif;
  color: #f7f9fa;
  box-sizing: border-box;
  margin: 0 auto;
}

.chart-title {
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  color: rgba(247, 249, 250, 0.6);
  margin: 0 0 16px 0;
}

.graph-wrapper {
  width: 100%;
  position: relative;
}

.svg-chart {
  width: 100%;
  height: auto;
  overflow: visible;
  display: block;
}

.chart-footer {
  font-size: 0.75rem;
  line-height: 1rem;
  font-style: italic;
  color: rgba(247, 249, 250, 0.3);
  margin-top: 1rem;
  margin-bottom: 0;
}

.spokeTwo {
  padding-top: 7rem;
  padding-bottom: 7rem;
  display: flex;
  flex-direction: row;
  justify-content: center;
  width: 100%;
  /* padding-left: 1.5rem; */
  /* padding-right: 1.5rem; */
  /* align-items: center; */
}

.spokeTwoLeft {
  padding-left: 1.5rem;
  width: 100%;
}

.spokeTwoLeft span {
  font-family: "DM Sans", sans-serif;
  color: #d4a843;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
}

.spokeTwoLeft h2 {
  font-size: clamp(2rem, 3.5vw, 3rem);
  font-weight: 600;
  color: #f7f9fa;
  font-family: "Fraunces", serif;
  line-height: 1.25;
  width: 70%;
  text-align: start;
  margin: 0;
}

.spokeTwoLeft p {
  font-family: "DM Sans", sans-serif;
  color: rgba(247, 249, 250, 0.55);
  line-height: 1.8;
  font-size: 1rem;
  margin-bottom: 2rem;
  width: 50%;
}

.spokeTwoCards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
  margin-bottom: 2.5rem;
  width: 50%;
}

.spokeTwoCardOne,
.spokeTwoCardTwo,
.spokeTwoCardThree,
.spokeTwoCardFour {
  display: flex;
  flex-direction: row;
  background: rgba(247, 249, 250, 0.04);
  border: 1px solid rgba(247, 249, 250, 0.07);
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
  padding-left: 1rem;
  padding-right: 1rem;
  border-radius: 0.75rem;
  align-items: center;
  gap: 0.75rem;
  text-align: center;
}

.spokeTwoCardOne span,
.spokeTwoCardTwo span,
.spokeTwoCardThree span,
.spokeTwoCardFour span {
  color: #f7f9fa;
  font-weight: 600;
  font-size: 0.875rem;
  line-height: 1.25rem;
  letter-spacing: 0;
}

.spokeTwoCardOne p,
.spokeTwoCardTwo p,
.spokeTwoCardThree p,
.spokeTwoCardFour p {
  margin: 0;
  font-size: 0.75rem;
  line-height: 1rem;
  color: rgba(247, 249, 250, 0.4);
}

.subsCard {
  background: rgba(212, 168, 67, 0.07);
  border: 1px solid rgba(212, 168, 67, 0.2);
  padding: 1.5rem;
  border-radius: 1rem;
  width: 45%;
}

.subsCard span {
  margin-left: 10px;
}

.subsCard p {
  color: rgba(247, 249, 250, 0.5);
  font-size: 0.75rem;
  line-height: 1rem;
  width: 100%;
}

.subsCard input {
  background: rgba(247, 249, 250, 0.06);
  border: 1px solid rgba(247, 249, 250, 0.12);
  color: #f7f9fa;
  font-family: "DM Sans", sans-serif;
  outline: 2px solid transparent;
  outline-offset: 2px;
  line-height: 1.25rem;
  font-size: 0.875rem;
  padding: 0.625rem 0.75rem;
  border-radius: 0.5rem;
  width: 70%;
}

.subsCard button {
  font-family: "DM Sans", sans-serif;
  animation: none;
  background: linear-gradient(135deg, #d4a843 0, #e8c06a 100%);
  color: #1b2a3d;
  font-weight: 700;
  letter-spacing: 0.04em;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    filter 0.2s ease;
  font-size: 0.875rem;
  line-height: 1.25rem;
  padding: 0.625rem 1.25rem;
  border-radius: 0.5rem;
  cursor: pointer;
  border: none;
  margin-left: 10px;
}

/* Interactive Video Player Component */
.player-card {
  width: 50%;
  height: fit-content;
  max-width: 580px;
  background: #0b1522;
  border: 1px solid rgba(247, 249, 250, 0.08);
  border-radius: 1.25rem;
  overflow: hidden;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.6);
  margin-right: 2rem;
}

/* Video Canvas & Overlays */
.player-view {
  position: relative;
  aspect-ratio: 16 / 9;
  background: radial-gradient(circle at center, #1b2a3d 0%, #0f1b2b 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.diagram-preview {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.diagram-svg {
  width: 100%;
  height: 100%;
}

.player-badge {
  position: absolute;
  top: 1rem;
  left: 1rem;
  z-index: 2;
  background: rgba(15, 27, 43, 0.75);
  border: 1px solid rgba(212, 168, 67, 0.3);
  color: #e8c06a;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 6px 12px;
  border-radius: 6px;
  backdrop-filter: blur(8px);
}

.play-trigger {
  position: absolute;
  z-index: 2;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: rgba(212, 168, 67, 0.85);
  color: #0f1b2b;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 0 24px rgba(232, 192, 106, 0.35);
  transition:
    transform 0.2s ease,
    background 0.2s ease;
  padding-left: 3px;
}

.play-trigger:hover {
  transform: scale(1.08);
  background: #e8c06a;
}

/* Controls Area */
.player-controls {
  padding: 0.75rem 1.25rem;
  background: #09111c;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.progress-bar-bg {
  width: 100%;
  height: 4px;
  background: rgba(247, 249, 250, 0.15);
  border-radius: 2px;
  position: relative;
  cursor: pointer;
}

.progress-bar-fill {
  height: 100%;
  background: #14919b;
  position: relative;
  border-radius: 2px;
}

.progress-scrubber {
  position: absolute;
  right: -4px;
  top: 50%;
  transform: translateY(-50%);
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #e8c06a;
}

.controls-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.controls-left,
.controls-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.icon-btn {
  background: transparent;
  border: none;
  color: rgba(247, 249, 250, 0.7);
  cursor: pointer;
  display: flex;
  align-items: center;
  padding: 0;
}

.icon-btn:hover {
  color: #ffffff;
}

.time-display {
  font-family: "DM Sans", sans-serif;
  font-size: 0.8rem;
  color: rgba(247, 249, 250, 0.6);
}

.speed-btn {
  background: rgba(20, 145, 155, 0.15);
  border: 1px solid rgba(20, 145, 155, 0.4);
  color: #14919b;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 4px;
  cursor: pointer;
}

/* Chapter List Area */
.chapters-list {
  padding: 0.5rem 0.75rem 1rem 0.75rem;
  background: #09111c;
  display: flex;
  flex-direction: column;
  gap: 10px;
  /* height: 100%; */
  overflow: hidden;
}

.chapter-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 10px 14px;
  border-radius: 8px;
  cursor: pointer;
  background: transparent;
  border: 1px solid transparent;
  transition: all 0.2s ease;
}

.chapter-item:hover {
  background: rgba(247, 249, 250, 0.03);
}

.chapter-item.active {
  background: rgba(20, 145, 155, 0.12);
  border-color: rgba(20, 145, 155, 0.3);
}

.chapter-time {
  font-family: "DM Sans", sans-serif;
  font-size: 0.8rem;
  color: #d4a843;
  font-weight: 700;
  min-width: 36px;
}

.chapter-title {
  font-family: "DM Sans", sans-serif;
  font-size: 0.85rem;
  color: rgba(247, 249, 250, 0.7);
  flex-grow: 1;
}

.chapter-item.active .chapter-title {
  color: #ffffff;
  font-weight: 600;
}

.active-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #e8c06a;
}

.spokeThree {
  display: flex;
  background: #0f1b2b;
  font-family: "DM Sans", sans-serif;
  padding-top: 7rem;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
  justify-content: center;
  align-items: center;
  flex-direction: row;
  padding-bottom: 7rem;
}

.spokeThreeLeft {
  width: 40%;
  margin-left: 1.5rem;
}

.spokeThree span {
  color: #0d7377;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
}

.spokeThree h2 {
  font-size: 2.2vw;
  font-weight: 600;
  color: #f7f9fa;
  font-family: "Fraunces", serif;
}

.spokeThree p {
  color: rgba(247, 249, 250, 0.55);
  line-height: 1.8;
  font-size: 1rem;
  margin-bottom: 2rem;
  width: 75%;
}

.spokeThreeBtns {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  flex-direction: column;
}

.spokeThreeBtns button {
  display: flex;
  align-items: center;
  cursor: pointer;
  background: rgba(247, 249, 250, 0.03);
  border: 1px solid rgba(247, 249, 250, 0.07);
  padding: 1rem;
  border-radius: 0.75rem;
  gap: 1rem;
  flex-direction: row;
  width: 70%;
  margin-top: 1rem;
  transition: ease 0.2s;
}

.spokeThreeBtns button:hover {
  background-color: rgba(13, 115, 119, 0.1);
  border: 1px solid rgba(13, 115, 119, 0.35);
}

.gold-icon,
.blue-icon {
  border-radius: 0.5rem;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
  width: 2.25rem;
  height: 2.25rem;
}

.spokeThreeBtns button span {
  width: 100%;
  color: rgb(247 249 250 / 1);
  font-weight: 600;
  font-size: 0.875rem;
  line-height: 1.25rem;
  margin-bottom: 0.125rem;
  letter-spacing: 0;
  font-family: "DM Sans", sans-serif;
}

.spoke3BtnText {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  flex-direction: column;
}

.spoke3BtnText p {
  width: 100%;
  margin: 0;
  color: rgba(247, 249, 250, 0.4);
  font-size: 0.75rem;
  line-height: 1rem;
  text-align: start;
}

/* Skill Tree Styles */
.skill-tree-container {
  background: rgba(247, 249, 250, 0.02);
  border: 1px solid rgba(247, 249, 250, 0.06);
  border-radius: 16px;
  padding: 24px;
  margin-top: 24px;
  font-family:
    system-ui,
    -apple-system,
    sans-serif;
  color: #e2e8f0;
  width: 50%;
}

/* Level Tabs */
.tree-tabs {
  display: flex;
  background: #111b27;
  border-radius: 8px;
  padding: 4px;
  gap: 8px;
  margin-bottom: 32px;
}

.tree-tab {
  flex: 1;
  background: transparent;
  border: none;
  padding: 10px 16px;
  border-radius: 6px;
  color: #64748b;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.05em;
  cursor: pointer;
  transition: all 0.2s;
}

.tree-tab.active-cyan {
  background: #152c34;
  color: #2dd4bf;
}

.tree-tab.active-gold {
  background: #23221d;
  color: #eab308;
}

/* Tree Graph Layout */
.tree-graph {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.tree-row {
  display: flex;
  justify-content: center;
  width: 100%;
  gap: 16px;
}

.row-double .tree-card {
  width: clamp(160px, 45%, 240px);
}

.row-quad {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  width: 100%;
  gap: 12px;
}

/* Connectors */
.tree-connectors {
  width: 100%;
  height: 35px;
  margin: -8px 0;
}

.tree-connectors svg {
  width: 100%;
  height: 100%;
}

/* Cards */
.tree-card {
  position: relative;
  background: #101c27;
  border: 1px solid #1e2d3d;
  border-radius: 10px;
  padding: 16px 20px;
  text-align: center;
  box-sizing: border-box;
}

.tree-card h3 {
  margin: 0 0 4px 0;
  font-size: 14px;
  font-weight: 600;
  color: #ffffff;
}

.tree-card p {
  margin: 0;
  font-size: 12px;
  color: #94a3b8;
}

/* Card Variants */
.cyan-highlight {
  background: rgba(13, 115, 119, 0.25);
  border: 1px solid #0d7377;
  box-shadow: 0 0 24px rgba(13, 115, 119, 0.3);
  transition:
    transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.25s ease;
}

.cyan-highlight:hover {
  background: rgba(13, 115, 119, 0.25);
  border: 1px solid #0d7377;
  box-shadow: 0 0 24px rgba(13, 115, 119, 0.3);
  transform: scale(1.04);
}

.dark-cyan-card {
  border-color: #1a3c48;
  background: #0f1c24;
}

.dark-gold-card {
  border-color: #3b3323;
  background: #181917;
}

/* Lock Icon */
.lock-icon {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 12px;
  height: 12px;
  color: #475569;
}

/* Footer Bar */
.tree-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #0f1924;
  border: 1px solid #1c2b3a;
  border-radius: 10px;
  padding: 14px 20px;
  margin-top: 24px;
  font-size: 13px;
}

.footer-stats {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #94a3b8;
}

.footer-stats .dot {
  width: 8px;
  height: 8px;
  background-color: #14b8a6;
  border-radius: 50%;
  display: inline-block;
}

.footer-callout {
  color: #eab308;
  font-weight: 600;
}

.assessment-card {
  background: rgba(247, 249, 250, 0.02);
  border: 1px solid rgba(247, 249, 250, 0.06);
  border-radius: 16px;
  padding: 32px;
  font-family:
    -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial,
    sans-serif;
  color: #ffffff;
  max-width: 1300px;
  box-sizing: border-box;
  width: 100%;
}

.card-header {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #64748b;
  margin-bottom: 28px;
  text-transform: uppercase;
}

.track-list {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.track-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.track-title {
  font-size: 15px;
  font-weight: 600;
  color: #ffffff;
}

.track-scores {
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.pre-score {
  color: #64748b;
}

.arrow {
  color: #475569;
  font-size: 12px;
}

.cyan-text {
  color: #2dd4bf;
  font-weight: 600;
}

.gold-text {
  color: #eab308;
  font-weight: 600;
}

/* Progress Bar Base */
.bar-container {
  width: 100%;
  height: 6px;
  background-color: #1e2d40;
  border-radius: 3px;
  overflow: hidden;
  position: relative;
}

.bar-fill {
  height: 100%;
  border-radius: 3px;
  position: relative;
  overflow: hidden;
}

.bar-pre {
  height: 100%;
  position: absolute;
  left: 0;
  top: 0;
}

/* Color Schemes */
.cyan-fill {
  background-color: #0d9488;
}

.cyan-pre-fill {
  background-color: #115e59;
}

.gold-fill {
  background-color: #d97706;
}

.gold-pre-fill {
  background-color: #92400e;
}

.spokeFour {
  padding-left: 1.5rem;
  overflow: hidden;
  padding-right: 1.5rem;
  padding-top: 7rem;
  padding-bottom: 7rem;
}

.spokeFour span {
  color: #d4a843;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  font-family: "DM Sans", sans-serif;
}

.spokeFour h2 {
  font-size: 3vw;
  font-weight: 600;
  color: #f7f9fa;
  font-family: "Fraunces", serif;
  max-width: 600px;
}

.spokeFour p {
  color: rgba(247, 249, 250, 0.5);
  font-family: "DM Sans", sans-serif;
  width: 36%;
  margin-bottom: 4rem;
}

.spokeFourCards {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
}

.spokeFourStats {
  display: flex;
  justify-content: space-evenly;
  align-items: center;
  flex-direction: row;
  gap: 1.25rem;
  max-width: 1300px;
  margin-bottom: 4rem;
  width: 100%;
}

.spokeFourCardOne,
.spokeFourCardTwo,
.spokeFourCardThree {
  background: hsla(0, 0%, 100%, 0.03);
  border: 1px solid rgba(247, 249, 250, 0.08);
  transition: border-color 0.3s ease;
  padding: 2rem;
  border-radius: 1rem;
  width: 100%;
  height: 100%;
}

.spokeFourCardOne h2,
.spokeFourCardThree h2 {
  margin: 0;
  font-size: 3vw;
  margin-bottom: 0.5rem;
  font-weight: 700;
  color: #d4a843;
  font-family: "Fraunces", serif;
  font-variant-numeric: tabular-nums;
  line-height: 1;
}
.spokeFourCardTwo h2 {
  margin: 0;
  font-size: 3vw;
  margin-bottom: 0.5rem;
  font-weight: 700;
  color: #14919b;
  font-family: "Fraunces", serif;
  font-variant-numeric: tabular-nums;
  line-height: 1;
}
.spokeFourCardOne span,
.spokeFourCardTwo span,
.spokeFourCardThree span {
  color: rgb(247 249 250 /1);
  font-weight: 600;
  font-size: 0.775rem;
  line-height: 1.25rem;
  margin-bottom: 0.5rem;
  font-family: "DM Sans", sans-serif;
  letter-spacing: 0;
}
.spokeFourCardOne p,
.spokeFourCardTwo p,
.spokeFourCardThree p {
  margin: 0;
  width: 120%;
  font-size: 0.75rem;
  line-height: 1rem;
  color: rgba(247, 249, 250, 0.4);
}

.review {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: row;
  width: 100%;
  max-width: 1300px;
  gap: 1.5rem;
  margin-top: 4rem;
}

.firstReview,
.seconedReview {
  background: rgba(247, 249, 250, 0.03);
  border: 1px solid rgba(247, 249, 250, 0.07);
  padding: 2rem;
  border-radius: 1rem;
}

.lift {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(212, 168, 67, 0.12);
  color: #d4a843;
  border: 1px solid rgba(212, 168, 67, 0.25);
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  padding-top: 0.25rem;
  padding-bottom: 0.25rem;
  padding-left: 0.75rem;
  padding-right: 0.75rem;
  border-radius: 9999px;
}

.firstReview p,
.seconedReview p {
  color: rgba(247, 249, 250, 0.8);
  font-family: "Fraunces", serif;
  font-size: 1.05rem;
  line-height: 1.625;
  font-style: italic;
  margin-bottom: 1.5rem;
  width: 90%;
}

.marcus,
.Dr {
  color: rgb(247 249 250 /1) !important;
  font-weight: 600 !important;
  font-size: 0.875rem !important;
  line-height: 1.25rem !important;
  letter-spacing: 0 !important;
}

.marDesc {
  margin: 0 !important;
  color: rgba(247, 249, 250, 0.45) !important;
  font-size: 0.75rem !important;
  line-height: 1rem !important;
}

.spoke-cta-section {
  position: relative;
  background: #0f1b2b;
  padding-top: 7rem;
  padding-bottom: 7rem;
  text-align: center;
  color: #ffffff;
  font-family:
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    Roboto,
    sans-serif;
  overflow: hidden;
}

/* Top Tagline */
.spoke-tag {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 32px;
}

.tag-line {
  width: 32px;
  height: 1px;
  background-color: #d4a84370;
}

.tag-text {
  font-size: 0.75rem;
  line-height: 1rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  color: #d4a843;
  text-transform: uppercase;
}

/* Main Heading */
.cta-heading {
  font-family: "Fraunces", serif;
  font-size: clamp(36px, 5vw, 56px);
  font-weight: 700;
  line-height: 1.15;
  margin: 0 0 24px 0;
  letter-spacing: -0.01em;
  color: #ffffff;
}

.gold-text {
  color: #e5b849;
}

/* Subtitle */
.cta-subheading {
  font-size: clamp(14px, 2vw, 17px);
  line-height: 1.6;
  color: #94a3b8;
  max-width: 680px;
  margin: 0 auto 40px;
  font-weight: 400;
}

/* Buttons */
.cta-buttons {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  margin-bottom: 48px;
  flex-wrap: wrap;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 28px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s ease;
  box-sizing: border-box;
}

.btn-primary {
  background: linear-gradient(180deg, #e5ba53 0%, #e8c06a 100%);
  color: #1b2a3d;
  box-shadow: 0 0 20px rgba(212, 168, 67, 0.25);
  border: 1px solid #f3d078;
  font-weight: 700;
  letter-spacing: 0.04em;
  transition: all ease 1s;
  animation: pulseGold 3s ease-in-out infinite;
  cursor: pointer;
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 8px 32px rgba(212, 168, 67, 0.3);
  filter: brightness(1.05);
  animation: none;
}

.btn-secondary {
  background-color: transparent;
  color: #ffffff;
  border: 1px solid #1e3a47;
  cursor: pointer;
}

.btn-secondary:hover {
  background: rgba(13, 115, 119, 0.2);
  box-shadow: 0 0 20px rgba(13, 115, 119, 0.25);
}

/* Features Row */
.cta-features {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 28px;
  flex-wrap: wrap;
  font-size: 13px;
  color: #64748b;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.feature-item svg {
  color: #0d9488;
}

/* Watermark background */
.watermark-text {
  position: absolute;
  bottom: -40px;
  left: 50%;
  transform: translateX(-50%);
  font-family: "Georgia", "Times New Roman", serif;
  font-size: clamp(100px, 20vw, 220px);
  font-weight: 900;
  color: rgba(255, 255, 255, 0.015);
  letter-spacing: 0.05em;
  pointer-events: none;
  user-select: none;
  white-space: nowrap;
  opacity: 0;
  visibility: hidden;
}

@media (max-width: 1024px) {
  .mainContainer {
    width: 100%;
  }

  .cards {
    width: 100%;
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
    padding: 0 1.5rem;
  }

  .cardsLeft,
  .cardsRight {
    width: 100%;
    flex-direction: row;
    justify-content: center;
    gap: 1rem;
    flex-wrap: wrap;
  }

  .cardLeftOne,
  .cardLeftTwo,
  .cardRightOne,
  .cardRightTwo {
    width: min(100%, 220px);
  }

  .cardRightTwo {
    margin-bottom: 20px;
  }

  .cardCenter {
    width: min(100%, 680px);
  }

  .form {
    padding: 2rem;
  }

  .spokeOne {
    flex-direction: column;
    padding: 4rem 1.5rem;
  }

  .leftSpoke,
  .rightSpoke {
    width: 100%;
  }

  .spokeOne h2,
  .spokeOne p {
    width: 100%;
    padding: 0;
  }

  .spokeOneCards {
    justify-content: center;
    flex-wrap: wrap;
  }

  .chart-card {
    max-width: 100%;
    padding: 1.5rem;
  }

  .spokeTwo {
    flex-direction: column;
    padding: 5rem 1.5rem;
  }

  .spokeTwoLeft {
    padding-left: 0;
    width: 100%;
  }

  .spokeTwoLeft h2,
  .spokeTwoLeft p {
    width: 100%;
  }

  .spokeCardOne,
  .spokeCardTwo,
  .spokeCardThree {
    display: flex;
    justify-content: center;
    align-items: center;
    background: hsla(0, 0%, 100%, 0.03);
    border: 1px solid rgba(247, 249, 250, 0.08);
    padding: 1.25rem;
    border-radius: 0.75rem;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    flex-direction: column;
    width: 100%;
    height: 15%;
    transition: all ease 0.3s;
  }

  .spokeCardThree {
    margin-bottom: 20px;
  }

  .spokeTwoCards {
    width: 100%;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .subsCard {
    width: 100%;
    margin-top: 1.5rem;
  }

  .player-card {
    width: 100%;
    margin-right: 0;
    margin-top: 2rem;
  }

  .spokeThree {
    flex-direction: column;
    padding: 5rem 1.5rem;
  }

  .spokeThreeLeft,
  .skill-tree-container {
    width: 100%;
    margin-left: 0;
  }

  .spokeThreeBtns {
    width: 100%;
  }

  .spokeThreeBtns button {
    width: 100%;
  }

  .skill-tree-container {
    padding: 20px;
    margin-top: 1.5rem;
  }

  .row-quad {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .spokeFour {
    padding: 5rem 1.5rem;
  }

  .spokeFour p {
    width: 100%;
    margin-bottom: 2rem;
  }

  .spokeFourStats {
    flex-direction: column;
    gap: 1rem;
  }

  .review {
    flex-direction: column;
    gap: 1rem;
  }

  .assessment-card {
    padding: 2rem;
  }

  .track-list {
    gap: 18px;
  }

  .spoke-cta-section {
    padding: 5rem 1.5rem;
  }
}

@media (max-width: 768px) {
  .navBar {
    flex-wrap: wrap;
    justify-content: center;
    gap: 12px;
    padding: 12px 16px;
  }

  .navBar button {
    width: 100%;
    max-width: 260px;
    padding: 0.75rem 1rem;
  }

  .hero h1 {
    font-size: clamp(2.2rem, 10vw, 3.5rem);
  }

  .heroDesc {
    max-width: 100%;
    padding: 0 1rem;
  }

  .cardCenter {
    width: 100%;
  }

  .form {
    padding: 1.75rem;
  }

  .stepperHeader {
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
  }

  .backBtn {
    position: static;
    margin-bottom: 1rem;
  }

  .formBtnContainer button {
    flex-direction: row;
    align-items: center;
    justify-content: center;
  }

  .firstRowBtnContainer {
    flex-wrap: wrap;
  }

  .firstRowBtnContainer button {
    flex: 1 1 calc(50% - 4px);
  }

  .seconedRowBtnContainer {
    grid-template-columns: 1fr;
  }

  .player-controls {
    padding: 1rem;
  }

  .controls-row {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
  }

  .controls-right {
    justify-content: space-between;
    width: 100%;
  }

  .chapter-item {
    flex-wrap: wrap;
    gap: 8px;
  }

  .spokeThreeBtns button {
    padding: 0.85rem;
  }

  .tree-tabs {
    flex-wrap: wrap;
  }

  .tree-tab {
    flex: 1 1 45%;
  }

  .tree-row {
    flex-direction: column;
    align-items: center;
  }

  .tree-card {
    width: 100%;
  }

  .tree-connectors {
    display: none;
  }

  .tree-footer {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
  }
}

@media (max-width: 640px) {
  .hero {
    padding-top: 1.5rem;
  }

  .cards {
    width: 100%;
    gap: 1rem;
  }

  .cardLeftOne,
  .cardLeftTwo,
  .cardRightOne,
  .cardRightTwo {
    width: 100%;
  }

  .cardCenter {
    width: 100%;
  }

  .form {
    padding: 1.5rem;
    margin-bottom: 2rem;
  }

  .stepperHeader {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: row;
    width: 100%;
    gap: 8px;
  }

  .stepItem {
    width: 10%;
    justify-content: space-between;
  }

  .stepDivider {
    display: none;
  }

  .stepLabel {
    display: none;
  }

  .stepBadge {
    width: 28px;
    height: 28px;
  }

  .spokeOne {
    padding: 3rem 1rem;
  }

  .spokeOne h2 {
    font-size: clamp(1.8rem, 8vw, 2.5rem);
  }

  .spokeOneCards {
    justify-content: center;
    align-items: center;
    margin: 0;
    flex-direction: column;
    gap: 1rem;
  }

  .spokeTwoLeft h2 {
    font-size: clamp(2rem, 7vw, 2.5rem);
  }

  .subsCard input {
    width: 100%;
    margin-bottom: 0.75rem;
  }

  .subsCard button {
    width: 100%;
    margin-left: 0;
  }

  .player-card {
    width: 100%;
    margin: 0;
  }

  .chapter-title {
    font-size: 0.8rem;
  }

  .spokeThree h2 {
    font-size: 2rem;
  }

  .spokeThreeBtns button {
    width: 100%;
  }

  .row-quad {
    grid-template-columns: 1fr;
  }

  .tree-footer {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
  }

  .spokeFour {
    padding: 4rem 1rem;
  }

  .spokeFour h2 {
    font-size: 2rem;
  }

  .spokeFourStats {
    flex-direction: column;
    align-items: stretch;
  }

  .review {
    gap: 1rem;
  }

  .spoke-cta-section {
    padding: 4rem 1rem;
  }

  .cta-buttons {
    flex-direction: column;
    gap: 12px;
  }

  .btn {
    width: 100%;
    justify-content: center;
  }

  .cta-features {
    gap: 12px;
  }

  .watermark-text {
    display: none;
  }
}
</style>
