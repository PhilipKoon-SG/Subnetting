// App State
let currentStep = 0;
let currentStepP3 = 0;
const totalSteps = 4;

// DOM Elements - Page 1 & 2
const page1 = document.getElementById('page-1');
const page2 = document.getElementById('page-2');
const btnNext = document.getElementById('btn-next');
const btnPrevPage = document.getElementById('btn-prev-page');
const btnRestart = document.getElementById('btn-restart');
const progressContainer = document.getElementById('progress-container');
const progressFill = document.getElementById('progress-fill');
const progressText = document.getElementById('progress-text');
const practiceCompletedCard = document.getElementById('practice-completed-card');
const binaryMaskDisplay = document.getElementById('binary-mask-display');

const placeholderA = document.getElementById('placeholder-a');
const placeholderB = document.getElementById('placeholder-b');
const placeholderC = document.getElementById('placeholder-c');
const placeholderD = document.getElementById('placeholder-d');

const popups = {
  a: document.getElementById('popup-a'),
  b: document.getElementById('popup-b'),
  c: document.getElementById('popup-c'),
  d: document.getElementById('popup-d')
};

const rows = {
  a: document.getElementById('row-a'),
  b: document.getElementById('row-b'),
  c: document.getElementById('row-c'),
  d: document.getElementById('row-d')
};

// DOM Elements - Page 3 (Practice 2)
const page3 = document.getElementById('page-3');
const btnPrevPageP3 = document.getElementById('btn-prev-page-p3');
const btnRestartP3 = document.getElementById('btn-restart-p3');
const btnNextPractice = document.getElementById('btn-next-practice');
const practiceP3CompletedCard = document.getElementById('practice-p3-completed-card');

const placeholderP3A = document.getElementById('placeholder-p3-a');
const placeholderP3B = document.getElementById('placeholder-p3-b');
const placeholderP3C = document.getElementById('placeholder-p3-c');
const placeholderP3D = document.getElementById('placeholder-p3-d');

const popupsP3 = {
  a: document.getElementById('popup-p3-a'),
  b: document.getElementById('popup-p3-b'),
  c: document.getElementById('popup-p3-c'),
  d: document.getElementById('popup-p3-d')
};

const rowsP3 = {
  a: document.getElementById('row-p3-a'),
  b: document.getElementById('row-p3-b'),
  c: document.getElementById('row-p3-c'),
  d: document.getElementById('row-p3-d')
};

// DOM Elements - Page 4 (Quiz)
const page4 = document.getElementById('page-4');
const btnRestartP4 = document.getElementById('btn-restart-p4');
const btnPrevPageP4 = document.getElementById('btn-prev-page-p4');
const btnToPage4 = document.getElementById('btn-to-page4');
const practiceP4CompletedCard = document.getElementById('practice-p4-completed-card');

const inputsP4 = {
  a: document.getElementById('input-p4-a'),
  b: document.getElementById('input-p4-b'),
  c: document.getElementById('input-p4-c'),
  d: document.getElementById('input-p4-d')
};

const btnsCheckP4 = {
  a: document.getElementById('btn-check-p4-a'),
  b: document.getElementById('btn-check-p4-b'),
  c: document.getElementById('btn-check-p4-c'),
  d: document.getElementById('btn-check-p4-d')
};

const rowsP4 = {
  a: document.getElementById('row-p4-a'),
  b: document.getElementById('row-p4-b'),
  c: document.getElementById('row-p4-c'),
  d: document.getElementById('row-p4-d')
};

// DOM Elements - Page 5 (Quiz 2)
const page5 = document.getElementById('page-5');
const btnRestartP5 = document.getElementById('btn-restart-p5');
const btnPrevPageP5 = document.getElementById('btn-prev-page-p5');
const btnToPage5 = document.getElementById('btn-to-page5');
const practiceP5CompletedCard = document.getElementById('practice-p5-completed-card');

const inputsP5 = {
  a: document.getElementById('input-p5-a'),
  b: document.getElementById('input-p5-b'),
  c: document.getElementById('input-p5-c'),
  d: document.getElementById('input-p5-d')
};

const btnsCheckP5 = {
  a: document.getElementById('btn-check-p5-a'),
  b: document.getElementById('btn-check-p5-b'),
  c: document.getElementById('btn-check-p5-c'),
  d: document.getElementById('btn-check-p5-d')
};

const rowsP5 = {
  a: document.getElementById('row-p5-a'),
  b: document.getElementById('row-p5-b'),
  c: document.getElementById('row-p5-c'),
  d: document.getElementById('row-p5-d')
};

// DOM Elements - Page 6 (Subnetting Table Tutorial)
const page6 = document.getElementById('page-6');
const btnRestartP6 = document.getElementById('btn-restart-p6');
const btnPrevPageP6 = document.getElementById('btn-prev-page-p6');
const btnToPage6 = document.getElementById('btn-to-page6');
const btnPrevStepP6 = document.getElementById('btn-prev-step-p6');
const btnNextStepP6 = document.getElementById('btn-next-step-p6');
const tableStepIndicator = document.getElementById('table-step-indicator');
const tablePopupBox = document.getElementById('table-popup-box');
const tablePopupText = document.getElementById('table-popup-text');
const subnetTableBody = document.getElementById('subnet-table-body');
const practiceP6CompletedCard = document.getElementById('practice-p6-completed-card');
const btnBackToHome = document.getElementById('btn-back-to-home');

// Initialization
document.addEventListener('DOMContentLoaded', () => {
  setupEventListeners();
  
  // Reposition active popups on resize
  window.addEventListener('resize', () => {
    const activeLetter = getStepLetter(currentStep);
    if (activeLetter) {
      positionPopup(activeLetter);
    }
    const activeLetterP3 = getStepLetterP3(currentStepP3);
    if (activeLetterP3) {
      positionPopupP3(activeLetterP3);
    }
    
    // Reposition page 6 popup on resize if it is active
    if (page6 && page6.classList.contains('active') && tableStepIndex <= 34) {
      let activeCell = null;
      if (tableStepIndex === 0) {
        activeCell = document.querySelector('.subnet-table thead tr');
      } else if (tableStepIndex === 1) {
        activeCell = document.getElementById('cell-sn-0');
      } else if (tableStepIndex === 2) {
        activeCell = document.getElementById('cell-sn-3');
      } else if (tableStepIndex >= 3 && tableStepIndex <= 10) {
        activeCell = document.getElementById(`cell-id-${tableStepIndex - 3}`);
      } else if (tableStepIndex >= 11 && tableStepIndex <= 18) {
        activeCell = document.getElementById(`cell-bc-${tableStepIndex - 11}`);
      } else if (tableStepIndex >= 19 && tableStepIndex <= 26) {
        activeCell = document.getElementById(`cell-usable1-${tableStepIndex - 19}`);
      } else if (tableStepIndex >= 27 && tableStepIndex <= 34) {
        activeCell = document.getElementById(`cell-usable2-${tableStepIndex - 27}`);
      }
      if (activeCell) {
        positionTablePopup(activeCell);
      }
    }
  });
});

// Helper for Practice 1 Step sequence (b -> a -> c -> d)
function getStepLetter(step) {
  switch(step) {
    case 1: return 'b';
    case 2: return 'a';
    case 3: return 'c';
    case 4: return 'd';
    default: return null;
  }
}

function getStepPlaceholder(step) {
  switch(step) {
    case 1: return placeholderB;
    case 2: return placeholderA;
    case 3: return placeholderC;
    case 4: return placeholderD;
    default: return null;
  }
}

// Helper for Practice 2 Step sequence (d -> c -> a -> b) (Correction)
function getStepLetterP3(step) {
  switch(step) {
    case 1: return 'd';
    case 2: return 'c'; // Question c is answered second
    case 3: return 'a'; // Question a is answered third
    case 4: return 'b'; // Question b is answered fourth
    default: return null;
  }
}

function getStepPlaceholderP3(step) {
  switch(step) {
    case 1: return placeholderP3D;
    case 2: return placeholderP3C; // Placeholder c is filled second
    case 3: return placeholderP3A; // Placeholder a is filled third
    case 4: return placeholderP3B; // Placeholder b is filled fourth
    default: return null;
  }
}

function setupEventListeners() {
  // Page 1 -> Page 2 Next
  btnNext.addEventListener('click', () => {
    page1.classList.remove('active');
    page2.classList.add('active');
    if (progressContainer) progressContainer.style.display = 'flex';
    initPractice();
  });

  // Page 2 -> Page 1 Back
  btnPrevPage.addEventListener('click', () => {
    page2.classList.remove('active');
    page1.classList.add('active');
    if (progressContainer) progressContainer.style.display = 'none';
    resetPracticeState();
  });

  // Popup progress buttons - Page 2
  document.getElementById('next-from-b').addEventListener('click', () => nextStep(2));
  document.getElementById('next-from-a').addEventListener('click', () => nextStep(3));
  document.getElementById('next-from-c').addEventListener('click', () => nextStep(4));
  document.getElementById('finish-practice').addEventListener('click', () => nextStep(5));

  // Restart Button - Page 2
  btnRestart.addEventListener('click', () => {
    initPractice();
  });

  // Page 2 Completed -> Page 3 Transition
  btnNextPractice.addEventListener('click', () => {
    page2.classList.remove('active');
    page3.classList.add('active');
    initPracticeP3();
  });

  // Page 3 -> Page 2 Back
  btnPrevPageP3.addEventListener('click', () => {
    page3.classList.remove('active');
    page2.classList.add('active');
    resetPracticeStateP3();
  });

  // Popup progress buttons - Page 3 (Sequence: D -> C -> A -> B)
  document.getElementById('next-from-p3-d').addEventListener('click', () => nextStepP3(2));
  document.getElementById('next-from-p3-c').addEventListener('click', () => nextStepP3(3));
  document.getElementById('next-from-p3-a').addEventListener('click', () => nextStepP3(4));
  document.getElementById('finish-p3-practice').addEventListener('click', () => nextStepP3(5));

  // Restart Button - Page 3
  btnRestartP3.addEventListener('click', () => {
    initPracticeP3();
  });

  // Page 3 Completed -> Page 4 Quiz Transition
  if (btnToPage4) {
    btnToPage4.addEventListener('click', () => {
      page3.classList.remove('active');
      page4.classList.add('active');
      initQuizP4();
    });
  }

  // Page 4 -> Page 3 Back
  if (btnPrevPageP4) {
    btnPrevPageP4.addEventListener('click', () => {
      page4.classList.remove('active');
      page3.classList.add('active');
      initPracticeP3();
    });
  }

  // Restart Button - Page 4
  if (btnRestartP4) {
    btnRestartP4.addEventListener('click', () => {
      initQuizP4();
    });
  }

  // Check Buttons & Enter Key - Page 4
  ['a', 'b', 'c', 'd'].forEach(id => {
    const btn = btnsCheckP4[id];
    if (btn) {
      btn.addEventListener('click', () => checkAnswerP4(id));
    }
    const input = inputsP4[id];
    if (input) {
      input.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
          checkAnswerP4(id);
        }
      });
    }
  });

  // Page 4 Completed -> Page 5 Quiz 2 Transition
  if (btnToPage5) {
    btnToPage5.addEventListener('click', () => {
      page4.classList.remove('active');
      page5.classList.add('active');
      initQuizP5();
    });
  }

  // Page 5 -> Page 4 Back
  if (btnPrevPageP5) {
    btnPrevPageP5.addEventListener('click', () => {
      page5.classList.remove('active');
      page4.classList.add('active');
      if (practiceP4CompletedCard) practiceP4CompletedCard.style.display = 'block';
    });
  }

  // Restart Button - Page 5
  if (btnRestartP5) {
    btnRestartP5.addEventListener('click', () => {
      initQuizP5();
    });
  }

  // Check Buttons & Enter Key - Page 5
  ['a', 'b', 'c', 'd'].forEach(id => {
    const btn = btnsCheckP5[id];
    if (btn) {
      btn.addEventListener('click', () => checkAnswerP5(id));
    }
    const input = inputsP5[id];
    if (input) {
      input.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
          checkAnswerP5(id);
        }
      });
    }
  });

  // Page 5 Completed -> Page 6 Subnet Table Tutorial Transition
  if (btnToPage6) {
    btnToPage6.addEventListener('click', () => {
      page5.classList.remove('active');
      page6.classList.add('active');
      initTableTutorial();
    });
  }

  // Page 6 -> Page 5 Back
  if (btnPrevPageP6) {
    btnPrevPageP6.addEventListener('click', () => {
      if (tablePopupBox) tablePopupBox.style.display = 'none';
      page6.classList.remove('active');
      page5.classList.add('active');
      if (practiceP5CompletedCard) practiceP5CompletedCard.style.display = 'block';
    });
  }

  // Page 6 Step controls
  if (btnPrevStepP6) {
    btnPrevStepP6.addEventListener('click', () => {
      if (isAnimatingSN) return;
      if (tableStepIndex > 0) {
        tableStepIndex--;
        updateTableTutorial();
      }
    });
  }

  if (btnNextStepP6) {
    btnNextStepP6.addEventListener('click', () => {
      if (isAnimatingSN) return;
      if (tableStepIndex < 35) {
        tableStepIndex++;
        updateTableTutorial();
      }
    });
  }

  if (btnRestartP6) {
    btnRestartP6.addEventListener('click', () => {
      initTableTutorial();
    });
  }

  if (btnBackToHome) {
    btnBackToHome.addEventListener('click', () => {
      if (tablePopupBox) tablePopupBox.style.display = 'none';
      page6.classList.remove('active');
      page1.classList.add('active');
    });
  }

  // Sidebar links - Page 1 navigation
  const sidebarLinks = document.querySelectorAll('.sidebar-link');
  sidebarLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetPageId = link.getAttribute('data-target');
      
      // Hide Page 1
      page1.classList.remove('active');
      
      // Hide all other pages just to be safe
      [page2, page3, page4, page5, page6, document.getElementById('page-7')].forEach(p => {
        if (p) p.classList.remove('active');
      });
      if (tablePopupBox) tablePopupBox.style.display = 'none';
      
      // Show target page and initialize its state
      if (targetPageId === 'page2') {
        page2.classList.add('active');
        if (progressContainer) progressContainer.style.display = 'flex';
        initPractice();
      } else if (targetPageId === 'page3') {
        page3.classList.add('active');
        if (progressContainer) progressContainer.style.display = 'none';
        initPracticeP3();
      } else if (targetPageId === 'page4') {
        page4.classList.add('active');
        if (progressContainer) progressContainer.style.display = 'none';
        initQuizP4();
      } else if (targetPageId === 'page5') {
        page5.classList.add('active');
        if (progressContainer) progressContainer.style.display = 'none';
        initQuizP5();
      } else if (targetPageId === 'page6') {
        page6.classList.add('active');
        if (progressContainer) progressContainer.style.display = 'none';
        initTableTutorial();
      } else if (targetPageId === 'page7') {
        const page7 = document.getElementById('page-7');
        if (page7) page7.classList.add('active');
        if (progressContainer) progressContainer.style.display = 'none';
        initPage7();
      }
    });
  });
}

// ==========================================
// PRACTICE 1 LOGIC (Page 2)
// ==========================================
function resetPracticeState() {
  currentStep = 0;
  [placeholderA, placeholderB, placeholderC, placeholderD].forEach(el => {
    el.innerText = '';
    el.classList.remove('filled', 'blink');
  });
  Object.values(popups).forEach(p => p.style.display = 'none');
  Object.values(rows).forEach(r => r.classList.remove('active'));
  if (practiceCompletedCard) practiceCompletedCard.style.display = 'none';
}

function initPractice() {
  resetPracticeState();
  setTimeout(() => {
    runStep(1);
  }, 400);
}

function runStep(step) {
  const prevLetter = getStepLetter(currentStep);
  if (prevLetter) {
    const prevPlaceholder = getStepPlaceholder(currentStep);
    if (prevPlaceholder) {
      prevPlaceholder.classList.remove('blink');
    }
  }

  currentStep = step;
  updateProgressBar();

  Object.values(rows).forEach(r => r.classList.remove('active'));
  Object.values(popups).forEach(p => p.style.display = 'none');

  const letter = getStepLetter(step);
  if (letter) {
    const rowEl = rows[letter];
    const popupEl = popups[letter];
    
    rowEl.classList.add('active');
    popupEl.style.display = 'block';
    
    positionPopup(letter);
    
    setTimeout(() => {
      let value = "";
      let placeholder = null;
      
      if (step === 1) {
        value = "2^2 = 4";
        placeholder = placeholderB;
      } else if (step === 2) {
        value = "2";
        placeholder = placeholderA;
      } else if (step === 3) {
        value = "/24+2 =/26";
        placeholder = placeholderC;
      } else if (step === 4) {
        value = "2^6=64";
        placeholder = placeholderD;
        binaryMaskDisplay.innerHTML = generateBinaryMask(26);
      }
      
      const source = popupEl.querySelector('.popup-body');
      flyToken(value, source, placeholder, () => {
        placeholder.classList.add('blink');
      });
    }, 300);
  } else if (step === 5) {
    if (practiceCompletedCard) {
      practiceCompletedCard.style.display = 'block';
      practiceCompletedCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }
}

function nextStep(targetStep) {
  runStep(targetStep);
}

function updateProgressBar() {
  if (!progressFill || !progressText) return;
  const percent = Math.min(((currentStep - 1) / totalSteps) * 100, 100);
  progressFill.style.width = `${percent}%`;
  
  if (currentStep <= totalSteps) {
    progressText.innerText = `Step ${currentStep} of ${totalSteps}`;
  } else {
    progressText.innerText = `Practice Completed!`;
  }
}

function positionPopup(letter) {
  const row = rows[letter];
  const popup = popups[letter];
  if (!row || !popup) return;
  
  if (window.innerWidth >= 900) {
    const rowRect = row.getBoundingClientRect();
    const container = document.getElementById('popups-container');
    const containerRect = container.getBoundingClientRect();
    const topOffset = rowRect.top - containerRect.top;
    
    popup.style.position = 'absolute';
    popup.style.top = `${topOffset}px`;
    popup.style.right = '0';
    popup.style.width = '100%';
  } else {
    popup.style.position = '';
    popup.style.top = '';
    popup.style.right = '';
    popup.style.width = '';
  }
}

// ==========================================
// PRACTICE 2 LOGIC (Page 3)
// ==========================================
function resetPracticeStateP3() {
  currentStepP3 = 0;
  [placeholderP3A, placeholderP3B, placeholderP3C, placeholderP3D].forEach(el => {
    el.innerText = '';
    el.classList.remove('filled', 'blink');
  });
  Object.values(popupsP3).forEach(p => p.style.display = 'none');
  Object.values(rowsP3).forEach(r => r.classList.remove('active'));
  if (practiceP3CompletedCard) practiceP3CompletedCard.style.display = 'none';
  if (btnPrevPageP3) btnPrevPageP3.style.display = 'none';
}

function initPracticeP3() {
  resetPracticeStateP3();
  setTimeout(() => {
    runStepP3(1);
  }, 400);
}

function runStepP3(step) {
  const prevLetter = getStepLetterP3(currentStepP3);
  if (prevLetter) {
    const prevPlaceholder = getStepPlaceholderP3(currentStepP3);
    if (prevPlaceholder) {
      prevPlaceholder.classList.remove('blink');
    }
  }

  currentStepP3 = step;

  // Toggle "Back to Practice 1" visibility: hide during steps 1-4, show on step 5
  if (btnPrevPageP3) {
    if (step >= 1 && step <= 4) {
      btnPrevPageP3.style.display = 'none';
    } else if (step === 5) {
      btnPrevPageP3.style.display = 'inline-flex';
    }
  }

  Object.values(rowsP3).forEach(r => r.classList.remove('active'));
  Object.values(popupsP3).forEach(p => p.style.display = 'none');

  const letter = getStepLetterP3(step);
  if (letter) {
    const rowEl = rowsP3[letter];
    const popupEl = popupsP3[letter];
    
    rowEl.classList.add('active');
    popupEl.style.display = 'block';
    
    positionPopupP3(letter);
    
    setTimeout(() => {
      let value = "";
      let placeholder = null;
      
      if (step === 1) {
        value = "2^5 = 32";
        placeholder = placeholderP3D;
      } else if (step === 2) {
        value = "32-5 = /27"; // Calculates prefix first using 32 - 5 zeros
        placeholder = placeholderP3C;
      } else if (step === 3) {
        value = "3"; // Borrowed bits
        placeholder = placeholderP3A;
      } else if (step === 4) {
        value = "2^3 = 8"; // Subnets created
        placeholder = placeholderP3B;
      }
      
      const source = popupEl.querySelector('.popup-body');
      flyToken(value, source, placeholder, () => {
        placeholder.classList.add('blink');
      });
    }, 300);
  } else if (step === 5) {
    if (practiceP3CompletedCard) {
      practiceP3CompletedCard.style.display = 'block';
      practiceP3CompletedCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }
}

function nextStepP3(targetStep) {
  runStepP3(targetStep);
}

function positionPopupP3(letter) {
  const row = rowsP3[letter];
  const popup = popupsP3[letter];
  if (!row || !popup) return;
  
  if (window.innerWidth >= 900) {
    const rowRect = row.getBoundingClientRect();
    const container = document.getElementById('popups-container-p3');
    const containerRect = container.getBoundingClientRect();
    const topOffset = rowRect.top - containerRect.top;
    
    popup.style.position = 'absolute';
    popup.style.top = `${topOffset}px`;
    popup.style.right = '0';
    popup.style.width = '100%';
  } else {
    popup.style.position = '';
    popup.style.top = '';
    popup.style.right = '';
    popup.style.width = '';
  }
}

// ==========================================
// SHARED UTILITIES
// ==========================================
function flyToken(text, startEl, endEl, callback) {
  const token = document.getElementById('flying-token');
  token.innerText = text;
  token.style.display = 'block';
  
  const startRect = startEl.getBoundingClientRect();
  const endRect = endEl.getBoundingClientRect();
  
  const startX = startRect.left + startRect.width / 2;
  const startY = startRect.top + startRect.height / 2;
  const endX = endRect.left + endRect.width / 2;
  const endY = endRect.top + endRect.height / 2;
  
  token.style.transition = 'none';
  token.style.left = `${startX}px`;
  token.style.top = `${startY}px`;
  token.style.transform = 'translate(-50%, -50%) scale(1.2)';
  token.style.opacity = '0';
  
  token.offsetHeight;
  
  token.style.transition = 'all 0.7s cubic-bezier(0.25, 1, 0.5, 1)';
  token.style.left = `${endX}px`;
  token.style.top = `${endY}px`;
  token.style.transform = 'translate(-50%, -50%) scale(1)';
  token.style.opacity = '1';
  
  setTimeout(() => {
    token.style.display = 'none';
    endEl.innerText = text;
    endEl.classList.add('filled');
    
    endEl.style.transform = 'scale(1.1)';
    setTimeout(() => {
      endEl.style.transform = '';
    }, 150);

    if (callback) callback();
  }, 700);
}

function generateBinaryMask(prefixLength) {
  let resultHtml = '';
  
  for (let octet = 0; octet < 4; octet++) {
    let bitsHtml = '';
    for (let bit = 0; bit < 8; bit++) {
      const bitIndex = octet * 8 + bit;
      if (bitIndex < prefixLength) {
        bitsHtml += '<span class="bit-one">1</span>';
      } else {
        bitsHtml += '<span class="bit-zero">0</span>';
      }
      
      if (bit === 3) {
        bitsHtml += ' ';
      }
    }
    
    resultHtml += bitsHtml;
    
    if (octet < 3) {
      resultHtml += '<span class="octet-dot">.</span> ';
    }
  }
  
  return resultHtml.trim();
}

// ==========================================
// PAGE 4 QUIZ STATE & LOGIC
// ==========================================
let p4StepIndex = 1; // 1 = b, 2 = a, 3 = c, 4 = d, 5 = completed

function showP4Modal(title, textHtml, buttons) {
  const overlay = document.getElementById('p4-modal-overlay');
  const titleEl = document.getElementById('p4-modal-title');
  const textEl = document.getElementById('p4-modal-text');
  const buttonsContainer = document.getElementById('p4-modal-buttons');
  
  if (!overlay || !titleEl || !textEl || !buttonsContainer) return;
  
  titleEl.innerText = title;
  textEl.innerHTML = textHtml;
  buttonsContainer.innerHTML = '';
  
  buttons.forEach(btnConfig => {
    const btn = document.createElement('button');
    btn.className = `btn ${btnConfig.class || 'btn-secondary'}`;
    btn.innerText = btnConfig.text;
    btn.addEventListener('click', () => {
      if (btnConfig.transitionToNewModal) {
        if (btnConfig.onClick) btnConfig.onClick();
      } else {
        overlay.classList.remove('active');
        setTimeout(() => {
          overlay.style.display = 'none';
        }, 300);
        if (btnConfig.onClick) btnConfig.onClick();
      }
    });
    buttonsContainer.appendChild(btn);
  });
  
  overlay.style.display = 'flex';
  // Force layout reflow
  overlay.offsetHeight;
  overlay.classList.add('active');
}

function clearAllP4Inputs() {
  const ids = ['a', 'b', 'c', 'd'];
  ids.forEach(id => {
    const input = inputsP4[id];
    if (input && !input.readOnly) {
      input.value = '';
    }
  });
}

function resetQuizStateP4() {
  p4StepIndex = 1;
  
  if (practiceP4CompletedCard) practiceP4CompletedCard.style.display = 'none';
  if (btnPrevPageP4) btnPrevPageP4.style.display = 'none';
  
  ['a', 'b', 'c', 'd'].forEach(id => {
    const input = inputsP4[id];
    if (input) {
      input.value = '';
      input.readOnly = false;
      input.disabled = false;
      input.classList.remove('correct');
    }
    const btn = btnsCheckP4[id];
    if (btn) {
      btn.disabled = false;
    }
  });
  
  // No active row styles on Page 4 to avoid giving away the answer order
  Object.values(rowsP4).forEach(row => {
    if (row) row.classList.remove('active');
  });
}

function initQuizP4() {
  resetQuizStateP4();
}

function checkAnswerP4(stmtId) {
  const input = inputsP4[stmtId];
  if (!input || input.readOnly) return;
  
  const rawValue = input.value.trim();
  const normalizedValue = rawValue.replace(/\s+/g, '').toLowerCase();
  
  // 1. Order check
  const expectedStmt = getP4ExpectedStmt(p4StepIndex);
  if (stmtId !== expectedStmt) {
    showWrongOrderModal(stmtId);
    return;
  }
  
  // 2. Value validation based on statement
  let isCorrect = false;
  if (stmtId === 'b') {
    isCorrect = (normalizedValue === '8' || normalizedValue === '2^3=8');
  } else if (stmtId === 'a') {
    isCorrect = (normalizedValue === '3');
  } else if (stmtId === 'c') {
    if (!rawValue.includes('/')) {
      showP4Modal("Format Error", "subnet mask must include '/'", [
        {
          text: "OK",
          class: "btn-primary",
          onClick: () => {
            input.focus();
          }
        }
      ]);
      return;
    }
    isCorrect = (normalizedValue === '/27' || normalizedValue === '/24+3=/27' || normalizedValue === '24+3=/27');
  } else if (stmtId === 'd') {
    isCorrect = (normalizedValue === '32' || normalizedValue === '2^5=32');
  }
  
  // 3. Process result
  if (isCorrect) {
    input.readOnly = true;
    input.classList.add('correct');
    const checkBtn = btnsCheckP4[stmtId];
    if (checkBtn) checkBtn.disabled = true;
    
    p4StepIndex++;
    
    const nextStmt = getP4ExpectedStmt(p4StepIndex);
    if (!nextStmt) {
      if (practiceP4CompletedCard) {
        practiceP4CompletedCard.style.display = 'block';
        practiceP4CompletedCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      if (btnPrevPageP4) {
        btnPrevPageP4.style.display = 'inline-flex';
      }
    }
  } else {
    showWrongAnswerValueModal(stmtId, rawValue);
  }
}

function getP4ExpectedStmt(stepIndex) {
  switch(stepIndex) {
    case 1: return 'b';
    case 2: return 'a';
    case 3: return 'c';
    case 4: return 'd';
    default: return null;
  }
}

function showWrongOrderModal(stmtId) {
  triggerP4ModalForStep(stmtId);
}

function showWrongAnswerValueModal(stmtId, rawValue) {
  triggerP4ModalForStep(stmtId);
}

function triggerP4ModalForStep(checkedStmtId) {
  if (p4StepIndex === 1) {
    showWrongAnswerModal(
      checkedStmtId,
      "Hint",
      "this is to support <span class=\"networks-blink\">a specific number of networks</span> so (b) should be answered first.",
      "what is the power of 2 number that is bigger than 7 and closest to 7"
    );
  } else if (p4StepIndex === 2) {
    showWrongAnswerModal(
      checkedStmtId,
      "Hint",
      "we need to determine the <span class=\"highlight-blink-cyan\">number of borrowed bits</span> next, since the number of subnets (8) was determined in (b).",
      "since 2<sup>(num of borrowed bits)</sup> = 8, and 2<sup>3</sup> = 8, what is the number of borrowed bits?"
    );
  } else if (p4StepIndex === 3) {
    showWrongAnswerModal(
      checkedStmtId,
      "Hint",
      "statement (c) is the <span class=\"highlight-blink-cyan\">new subnet mask</span>, which should be answered next using the borrowed bits from (a).",
      "the new mask is the given mask /24 plus the 3 borrowed bits. What is 24 + 3?"
    );
  } else if (p4StepIndex === 4) {
    showWrongAnswerModal(
      checkedStmtId,
      "Hint",
      "how many zeros are there in a /27 subnet mask?",
      "since the new mask is /27, it has 32 - 27 = 5 zeros. What is 2<sup>5</sup>?"
    );
  }
}

function showWrongAnswerModal(checkedStmtId, hintTitle, hintBodyHtml, furtherHintBodyHtml) {
  showP4Modal("Wrong Answer", "Either answer is wrong or wrong statement is being answered.", [
    {
      text: "Try Again",
      class: "btn-secondary",
      onClick: () => {
        const input = inputsP4[checkedStmtId];
        if (input) {
          input.value = '';
          input.focus();
        }
      }
    },
    {
      text: "Hint",
      class: "btn-primary",
      transitionToNewModal: true,
      onClick: () => {
        showP4Modal(hintTitle, hintBodyHtml, [
          {
            text: "OK",
            class: "btn-secondary",
            onClick: () => {
              clearAllP4Inputs();
            }
          },
          {
            text: "Further Hint",
            class: "btn-primary",
            transitionToNewModal: true,
            onClick: () => {
              showP4Modal("Further Hint", furtherHintBodyHtml, [
                {
                  text: "OK",
                  class: "btn-primary",
                  onClick: () => {
                    clearAllP4Inputs();
                  }
                }
              ]);
            }
          }
        ]);
      }
    }
  ]);
}

// ==========================================
// PAGE 5 QUIZ STATE & LOGIC (hosts scenario)
// ==========================================
let p5StepIndex = 1; // 1 = d, 2 = c, 3 = a, 4 = b, 5 = completed

function clearAllP5Inputs() {
  const ids = ['a', 'b', 'c', 'd'];
  ids.forEach(id => {
    const input = inputsP5[id];
    if (input && !input.readOnly) {
      input.value = '';
    }
  });
}

function resetQuizStateP5() {
  p5StepIndex = 1;
  
  if (practiceP5CompletedCard) practiceP5CompletedCard.style.display = 'none';
  if (btnPrevPageP5) btnPrevPageP5.style.display = 'none';
  
  ['a', 'b', 'c', 'd'].forEach(id => {
    const input = inputsP5[id];
    if (input) {
      input.value = '';
      input.readOnly = false;
      input.disabled = false;
      input.classList.remove('correct');
    }
    const btn = btnsCheckP5[id];
    if (btn) {
      btn.disabled = false;
    }
  });
  
  Object.values(rowsP5).forEach(row => {
    if (row) row.classList.remove('active');
  });
}

function initQuizP5() {
  resetQuizStateP5();
}

function checkAnswerP5(stmtId) {
  const input = inputsP5[stmtId];
  if (!input || input.readOnly) return;
  
  const rawValue = input.value.trim();
  const normalizedValue = rawValue.replace(/\s+/g, '').toLowerCase();
  
  // 1. Order check
  const expectedStmt = getP5ExpectedStmt(p5StepIndex);
  if (stmtId !== expectedStmt) {
    showWrongOrderModalP5(stmtId);
    return;
  }
  
  // 2. Value validation based on statement (D -> C -> A -> B)
  let isCorrect = false;
  if (stmtId === 'd') {
    isCorrect = (normalizedValue === '16' || normalizedValue === '2^4=16');
  } else if (stmtId === 'c') {
    if (!rawValue.includes('/')) {
      showP4Modal("Format Error", "subnet mask must include '/'", [
        {
          text: "OK",
          class: "btn-primary",
          onClick: () => {
            input.focus();
          }
        }
      ]);
      return;
    }
    isCorrect = (normalizedValue === '/28' || normalizedValue === '/24+4=/28' || normalizedValue === '24+4=/28');
  } else if (stmtId === 'a') {
    isCorrect = (normalizedValue === '4');
  } else if (stmtId === 'b') {
    isCorrect = (normalizedValue === '16' || normalizedValue === '2^4=16');
  }
  
  // 3. Process result
  if (isCorrect) {
    input.readOnly = true;
    input.classList.add('correct');
    const checkBtn = btnsCheckP5[stmtId];
    if (checkBtn) checkBtn.disabled = true;
    
    p5StepIndex++;
    
    const nextStmt = getP5ExpectedStmt(p5StepIndex);
    if (!nextStmt) {
      if (practiceP5CompletedCard) {
        practiceP5CompletedCard.style.display = 'block';
        practiceP5CompletedCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      if (btnPrevPageP5) {
        btnPrevPageP5.style.display = 'inline-flex';
      }
    }
  } else {
    showWrongAnswerValueModalP5(stmtId, rawValue);
  }
}

function getP5ExpectedStmt(stepIndex) {
  switch(stepIndex) {
    case 1: return 'd';
    case 2: return 'c';
    case 3: return 'a';
    case 4: return 'b';
    default: return null;
  }
}

function showWrongOrderModalP5(stmtId) {
  triggerP5ModalForStep(stmtId);
}

function showWrongAnswerValueModalP5(stmtId, rawValue) {
  triggerP5ModalForStep(stmtId);
}

function triggerP5ModalForStep(checkedStmtId) {
  if (p5StepIndex === 1) {
    showWrongAnswerModalP5(
      checkedStmtId,
      "Hint",
      "this is to support a <span class=\"networks-blink\">specific number of hosts</span> so (d) should be answered first.",
      "what is the power of 2 number that is bigger than 10+2=12 and closest to 12"
    );
  } else if (p5StepIndex === 2) {
    showWrongAnswerModalP5(
      checkedStmtId,
      "Hint",
      "from (d), you have determined number of zeros in mask. With this info, will you be able to <span class=\"highlight-blink-cyan\">find new mask</span>? Which statement is that?",
      "there are 4 zeros in the new subnet mask from (d). So what is the new subnet mask"
    );
  } else if (p5StepIndex === 3) {
    showWrongAnswerModalP5(
      checkedStmtId,
      "Hint",
      "after having determined the new mask, which remaining statement can we answer?",
      "how many borrowed bits when subnet mask changes from /24 (given) to /28 (as in statement (c))?"
    );
  } else if (p5StepIndex === 4) {
    showWrongAnswerModalP5(
      checkedStmtId,
      "Hint",
      "how many subnets are created when we borrow 4 bits?",
      "since the number of borrowed bits is 4, what is 2<sup>4</sup>?"
    );
  }
}

function showWrongAnswerModalP5(checkedStmtId, hintTitle, hintBodyHtml, furtherHintBodyHtml) {
  showP4Modal("Wrong Answer", "Either answer is wrong or wrong statement is being answered.", [
    {
      text: "Try Again",
      class: "btn-secondary",
      onClick: () => {
        const input = inputsP5[checkedStmtId];
        if (input) {
          input.value = '';
          input.focus();
        }
      }
    },
    {
      text: "Hint",
      class: "btn-primary",
      transitionToNewModal: true,
      onClick: () => {
        showP4Modal(hintTitle, hintBodyHtml, [
          {
            text: "OK",
            class: "btn-secondary",
            onClick: () => {
              clearAllP5Inputs();
            }
          },
          {
            text: "Further Hint",
            class: "btn-primary",
            transitionToNewModal: true,
            onClick: () => {
              showP4Modal("Further Hint", furtherHintBodyHtml, [
                {
                  text: "OK",
                  class: "btn-primary",
                  onClick: () => {
                    clearAllP5Inputs();
                  }
                }
              ]);
            }
          }
        ]);
      }
    }
  ]);
}

// ==========================================
// PAGE 6: SUBNETTING TABLE TUTORIAL LOGIC
// ==========================================
let tableStepIndex = 0; // Starts at Step 0 (Draw table)
let prevTableStepIndex = -1;
let isAnimatingSN = false;
let animatedSNCount = 0;

function resetTableTutorial() {
  tableStepIndex = 0;
  prevTableStepIndex = -1;
  isAnimatingSN = false;
  if (practiceP6CompletedCard) practiceP6CompletedCard.style.display = 'none';
  if (tablePopupBox) tablePopupBox.style.display = 'none';
}

function initTableTutorial() {
  resetTableTutorial();
  updateTableTutorial();
}

function runSNAnimation() {
  isAnimatingSN = true;
  animatedSNCount = 0;
  
  if (btnPrevStepP6) btnPrevStepP6.disabled = true;
  if (btnNextStepP6) btnNextStepP6.disabled = true;
  if (tablePopupBox) tablePopupBox.style.display = 'none';
  
  let snInterval = setInterval(() => {
    animatedSNCount++;
    renderTableRows(2, animatedSNCount);
    
    if (animatedSNCount === 7) {
      clearInterval(snInterval);
      isAnimatingSN = false;
      
      // Complete rendering of Step 2 (full S/N column blinking)
      renderTableRows(2, 7);
      
      if (btnPrevStepP6) btnPrevStepP6.disabled = false;
      if (btnNextStepP6) btnNextStepP6.disabled = false;
      
      if (tablePopupBox && tablePopupText) {
        tablePopupBox.style.display = 'block';
        tablePopupText.innerHTML = `2) Number of subnets created is 8 (from statement b), so we fill in 8 rows representing Subnets 0 to 7.`;
        
        // Target middle row S/N for popup positioning
        setTimeout(() => {
          const activeCell = document.getElementById('cell-sn-3');
          positionTablePopup(activeCell);
        }, 50);
      }
    }
  }, 200);
}

function updateTableTutorial() {
  if (!subnetTableBody) return;
  
  // Trigger S/N animation if advancing forward from Step 1 to Step 2
  if (tableStepIndex === 2 && prevTableStepIndex === 1 && !isAnimatingSN) {
    runSNAnimation();
    prevTableStepIndex = tableStepIndex;
    return;
  }
  
  if (isAnimatingSN) return;
  
  // Disable / Enable step navigation buttons
  if (btnPrevStepP6) {
    btnPrevStepP6.disabled = (tableStepIndex === 0);
  }
  if (btnNextStepP6) {
    if (tableStepIndex === 35) {
      btnNextStepP6.style.display = 'none';
    } else {
      btnNextStepP6.style.display = 'inline-flex';
    }
  }
  
  // Update step indicators
  if (tableStepIndicator) {
    if (tableStepIndex <= 34) {
      tableStepIndicator.innerText = `Step ${tableStepIndex} of 34`;
    } else {
      tableStepIndicator.innerText = `Tutorial Completed!`;
    }
  }
  
  // Render table rows
  renderTableRows(tableStepIndex, 7);
  
  // Show / Hide completed success card
  if (practiceP6CompletedCard) {
    if (tableStepIndex === 35) {
      practiceP6CompletedCard.style.display = 'block';
      practiceP6CompletedCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
      practiceP6CompletedCard.style.display = 'none';
    }
  }
  
  // Update popup box and positioning
  if (tablePopupBox) {
    if (tableStepIndex === 35) {
      tablePopupBox.style.display = 'none';
    } else {
      tablePopupBox.style.display = 'block';
      
      let explainText = '';
      let activeCell = null;
      
      if (tableStepIndex === 0) {
        explainText = `Start by drawing a subnetting table with the shown column headings.`;
        activeCell = document.querySelector('.subnet-table thead tr');
      } else if (tableStepIndex === 1) {
        explainText = `1) Fill in S/N column first. Always start from 0`;
        activeCell = document.getElementById('cell-sn-0');
      } else if (tableStepIndex === 2) {
        explainText = `2) Number of subnets created is 8 (from statement b), so we fill in 8 rows representing Subnets 0 to 7.`;
        activeCell = document.getElementById('cell-sn-3');
      } else if (tableStepIndex >= 3 && tableStepIndex <= 10) {
        const activeRow = tableStepIndex - 3;
        if (activeRow === 0) {
          explainText = `3) Start with the given network address (192.168.1.0) and use the new subnet mask (/27) from statement (c).`;
        } else if (activeRow === 1) {
          explainText = `4) Each subnet ID or NW Address will increase by number of IP addresses from previous subnet (32, from statement d): 0 + 32 = 32.`;
        } else {
          explainText = `4) Increase by 32 from previous subnet ID or NW Address: ${ (activeRow - 1) * 32 } + 32 = ${ activeRow * 32 }.`;
        }
        activeCell = document.getElementById(`cell-id-${activeRow}`);
      } else if (tableStepIndex >= 11 && tableStepIndex <= 18) {
        const activeRow = tableStepIndex - 11;
        if (activeRow === 0) {
          explainText = `5) BC address is one IP address before next subnet ID. For Subnet 0, the broadcast address is 192.168.1.31, which is 1 IP before Subnet 1 ID 192.168.1.32.`;
        } else if (activeRow < 7) {
          explainText = `5) One IP address before next subnet ID or NW Address: 192.168.1.${ (activeRow + 1) * 32 } (Subnet ${ activeRow + 1 } ID) - 1 = 192.168.1.${ activeRow * 32 + 31 }.`;
        } else {
          explainText = `For BC address of this last subnet, increase the last octet of the BC address of previous subnet by number of IP addresses, ie 192.168.1.223+32 = 192.168.1.255`;
        }
        activeCell = document.getElementById(`cell-bc-${activeRow}`);
      } else if (tableStepIndex >= 19 && tableStepIndex <= 26) {
        const activeRow = tableStepIndex - 19;
        if (activeRow === 0) {
          explainText = `6) 1st Usable is one IP address after subnet ID or NW Address. For Subnet 0, it is 192.168.1.0 + 1 = 192.168.1.1.`;
        } else {
          explainText = `6) One IP address after subnet ID or NW Address: 192.168.1.${ activeRow * 32 } + 1 = 192.168.1.${ activeRow * 32 + 1 }.`;
        }
        activeCell = document.getElementById(`cell-usable1-${activeRow}`);
      } else if (tableStepIndex >= 27 && tableStepIndex <= 34) {
        const activeRow = tableStepIndex - 27;
        if (activeRow === 0) {
          explainText = `7) Last Usable is one IP address before BC address. For Subnet 0, it is 192.168.1.31 - 1 = 192.168.1.30.`;
        } else {
          explainText = `7) One IP address before BC address: 192.168.1.${ activeRow * 32 + 31 } - 1 = 192.168.1.${ activeRow * 32 + 30 }.`;
        }
        activeCell = document.getElementById(`cell-usable2-${activeRow}`);
      }
      
      if (tablePopupText) {
        tablePopupText.innerHTML = explainText;
      }
      
      // Delay positioning slightly to let DOM updates compute heights
      setTimeout(() => {
        positionTablePopup(activeCell);
      }, 50);
    }
  }
  
  prevTableStepIndex = tableStepIndex;
}

function renderTableRows(stepIndex, limitSN = 7) {
  if (!subnetTableBody) return;
  subnetTableBody.innerHTML = '';
  
  for (let i = 0; i < 8; i++) {
    const tr = document.createElement('tr');
    
    let snText = '';
    let subnetIdText = '';
    let firstUsableText = '';
    let lastUsableText = '';
    let broadcastText = '';
    
    let snClass = '';
    let subnetIdClass = '';
    let firstUsableClass = '';
    let lastUsableClass = '';
    let broadcastClass = '';
    
    // S/N column (introduced at Step 1 for row 0, and Step 2 for rows 1-7)
    if (stepIndex === 1) {
      if (i === 0) {
        snText = '0';
        snClass = 'cell-active';
      }
    } else if (stepIndex === 2) {
      if (i === 0) {
        snText = '0';
        snClass = 'cell-active';
      } else if (i <= limitSN) {
        snText = i.toString();
        snClass = 'cell-active';
      }
    } else if (stepIndex > 2) {
      snText = i.toString();
      snClass = 'cell-inactive';
    }
    
    // Subnet ID column (introduced cell-by-cell at steps 3 to 10)
    if (stepIndex >= 3) {
      const activeRow = stepIndex - 3;
      if (i <= activeRow && stepIndex <= 10) {
        subnetIdText = `192.168.1.${i * 32} /27`;
        if (i === activeRow) {
          subnetIdClass = 'cell-active';
        } else {
          subnetIdClass = 'cell-inactive';
        }
      } else if (stepIndex > 10) {
        subnetIdText = `192.168.1.${i * 32} /27`;
        subnetIdClass = 'cell-inactive';
      }
    }
    
    // Broadcast column (introduced cell-by-cell at steps 11 to 18)
    if (stepIndex >= 11) {
      const activeRow = stepIndex - 11;
      if (i <= activeRow && stepIndex <= 18) {
        broadcastText = `192.168.1.${i * 32 + 31}`;
        if (i === activeRow) {
          broadcastClass = 'cell-active';
          if (i < 7) {
            broadcastClass += ' relation-target';
          }
        } else {
          broadcastClass = 'cell-inactive';
        }
      } else if (stepIndex > 18) {
        broadcastText = `192.168.1.${i * 32 + 31}`;
        broadcastClass = 'cell-inactive';
      }
      
      // Relationship highlights when activeRow is being filled
      if (stepIndex <= 18) {
        const activeRow = stepIndex - 11;
        if (i === activeRow + 1 && activeRow < 7) {
          subnetIdClass = 'relation-source';
        }
      }
    }
    
    // 1st Usable column (introduced cell-by-cell at steps 19 to 26)
    if (stepIndex >= 19) {
      const activeRow = stepIndex - 19;
      if (i <= activeRow && stepIndex <= 26) {
        firstUsableText = `192.168.1.${i * 32 + 1}`;
        if (i === activeRow) {
          firstUsableClass = 'cell-active relation-target';
          subnetIdClass = 'relation-source';
        } else {
          firstUsableClass = 'cell-inactive';
        }
      } else if (stepIndex > 26) {
        firstUsableText = `192.168.1.${i * 32 + 1}`;
        firstUsableClass = 'cell-inactive';
      }
    }
    
    // Last Usable column (introduced cell-by-cell at steps 27 to 34)
    if (stepIndex >= 27) {
      const activeRow = stepIndex - 27;
      if (i <= activeRow && stepIndex <= 34) {
        lastUsableText = `192.168.1.${i * 32 + 30}`;
        if (i === activeRow) {
          lastUsableClass = 'cell-active relation-target';
          broadcastClass = 'relation-source';
        } else {
          lastUsableClass = 'cell-inactive';
        }
      } else if (stepIndex > 34) {
        lastUsableText = `192.168.1.${i * 32 + 30}`;
        lastUsableClass = 'cell-inactive';
      }
    }
    
    // Add cells to row
    const tdSn = document.createElement('td');
    tdSn.id = `cell-sn-${i}`;
    if (snClass) tdSn.className = snClass;
    tdSn.innerText = snText;
    tr.appendChild(tdSn);
    
    const tdSubnetId = document.createElement('td');
    tdSubnetId.id = `cell-id-${i}`;
    if (subnetIdClass) tdSubnetId.className = subnetIdClass;
    tdSubnetId.innerText = subnetIdText;
    tr.appendChild(tdSubnetId);
    
    const tdFirstUsable = document.createElement('td');
    tdFirstUsable.id = `cell-usable1-${i}`;
    if (firstUsableClass) tdFirstUsable.className = firstUsableClass;
    tdFirstUsable.innerText = firstUsableText;
    tr.appendChild(tdFirstUsable);
    
    const tdLastUsable = document.createElement('td');
    tdLastUsable.id = `cell-usable2-${i}`;
    if (lastUsableClass) tdLastUsable.className = lastUsableClass;
    tdLastUsable.innerText = lastUsableText;
    tr.appendChild(tdLastUsable);
    
    const tdBroadcast = document.createElement('td');
    tdBroadcast.id = `cell-bc-${i}`;
    if (broadcastClass) tdBroadcast.className = broadcastClass;
    tdBroadcast.innerText = broadcastText;
    tr.appendChild(tdBroadcast);
    
    subnetTableBody.appendChild(tr);
  }
}

function positionTablePopup(activeCell) {
  if (!tablePopupBox || !activeCell) return;
  
  tablePopupBox.style.display = 'block';
  
  const cellRect = activeCell.getBoundingClientRect();
  const workspace = document.querySelector('.table-tutorial-workspace');
  if (!workspace) return;
  const workspaceRect = workspace.getBoundingClientRect();
  
  const cellLeftInWorkspace = cellRect.left - workspaceRect.left;
  const cellTopInWorkspace = cellRect.top - workspaceRect.top;
  const cellWidth = cellRect.width;
  const cellHeight = cellRect.height;
  
  const popupWidth = tablePopupBox.offsetWidth;
  const popupHeight = tablePopupBox.offsetHeight;
  
  // Position popup box
  let top = 0;
  let left = 0;
  
  if (tableStepIndex === 0) {
    // Step 0 Exception: Position below the headers row, centered
    top = cellTopInWorkspace + cellHeight + 10;
    left = cellLeftInWorkspace + (cellWidth - popupWidth) / 2;
    tablePopupBox.className = 'table-popup-box glass arrow-top';
  } else {
    // Center popup vertically relative to the cell
    top = cellTopInWorkspace + (cellHeight - popupHeight) / 2;
    
    // Constrain top/bottom to stay within workspace boundaries
    const maxTop = workspaceRect.height - popupHeight - 5;
    top = Math.max(5, Math.min(maxTop, top));
    
    // Determine if cell center is in the left or right half of the table
    const cellCenterInWorkspace = cellLeftInWorkspace + cellWidth / 2;
    const tableMidpoint = workspaceRect.width / 2;
    
    if (cellCenterInWorkspace < tableMidpoint) {
      // Left half: Place popup to the right of the cell (15px gap)
      left = cellLeftInWorkspace + cellWidth + 15;
      tablePopupBox.className = 'table-popup-box glass arrow-left';
    } else {
      // Right half: Place popup to the left of the cell (15px gap)
      left = cellLeftInWorkspace - popupWidth - 15;
      tablePopupBox.className = 'table-popup-box glass arrow-right';
    }
  }
  
  // Constrain left horizontally within workspace
  const maxLeft = workspaceRect.width - popupWidth - 5;
  left = Math.max(5, Math.min(maxLeft, left));
  
  tablePopupBox.style.top = `${top}px`;
  tablePopupBox.style.left = `${left}px`;
  
  // Align the arrow vertically with the center of the cell
  const arrow = tablePopupBox.querySelector('.table-popup-arrow');
  if (arrow) {
    if (tableStepIndex === 0) {
      arrow.style.left = '50%';
      arrow.style.top = '';
    } else {
      let arrowTop = (cellTopInWorkspace + cellHeight / 2) - top;
      // Keep arrow within popup bounds (with 10px margin)
      arrowTop = Math.max(10, Math.min(popupHeight - 10, arrowTop));
      arrow.style.top = `${arrowTop}px`;
      arrow.style.left = '';
    }
  }
}

// ==========================================
// PAGE 7: CUSTOM SUBNETTING PLAYGROUND LOGIC
// ==========================================

let p7State = {
  requirementType: null, // 'networks' or 'hosts'
  givenIpStr: '',        // e.g. '192.168.1.0'
  givenPrefix: 24,       // e.g. 24
  targetCount: 0,        // subnets or hosts
  
  // Calculated answers
  borrowedBits: 0,
  subnetsCreated: 0,
  newPrefix: 0,
  ipAddressesCount: 0,
  hostsPerSubnet: 0,
  
  // Steps
  quizStepIndex: 1,      // 1 to 4 statements solver
  expectedOrder: [],     // sequence of statement IDs
  
  // Table
  rowsCount: 8,          // R rows
  tableStep: 0,          // current step index in table sequence
  tableCellsSequence: [], // array of objects { row, col }
};

function ipToInt(ipStr) {
  return ipStr.split('.').reduce((acc, octet) => (acc << 8) + parseInt(octet, 10), 0) >>> 0;
}

function intToIp(ipInt) {
  return [
    (ipInt >>> 24) & 255,
    (ipInt >>> 16) & 255,
    (ipInt >>> 8) & 255,
    ipInt & 255
  ].join('.');
}

function parseIpAndPrefix(inputStr) {
  const clean = inputStr.replace(/\s+/g, '');
  const parts = clean.split('/');
  if (parts.length !== 2) return null;
  const ipStr = parts[0];
  const prefixStr = parts[1];
  
  const prefix = parseInt(prefixStr, 10);
  if (isNaN(prefix) || prefix < 0 || prefix > 32) return null;
  
  const ipParts = ipStr.split('.');
  if (ipParts.length !== 4) return null;
  
  const octets = [];
  for (let i = 0; i < 4; i++) {
    const o = parseInt(ipParts[i], 10);
    if (isNaN(o) || o < 0 || o > 255) return null;
    octets.push(o);
  }
  
  const ipInt = octets.reduce((acc, octet) => (acc << 8) + octet, 0) >>> 0;
  return { ipStr, prefix, ipInt, octets };
}

function validateNetworkAddress(ipInt, prefix) {
  if (prefix === 32) return true;
  const mask = (0xffffffff << (32 - prefix)) >>> 0;
  return (ipInt & ~mask) === 0;
}

function toBinaryGroups(ipInt, prefix, blinkHost) {
  let html = '';
  for (let j = 0; j < 32; j++) {
    if (j > 0 && j % 4 === 0) {
      if (j % 8 === 0) {
        html += '. ';
      } else {
        html += ' ';
      }
    }
    const bit = (ipInt >>> (31 - j)) & 1;
    const isHost = j >= prefix;
    if (isHost && blinkHost) {
      html += `<span class="host-blink">${bit}</span>`;
    } else if (isHost) {
      html += `<span class="bit-zero">${bit}</span>`;
    } else {
      html += `<span class="bit-one">${bit}</span>`;
    }
  }
  return html;
}

function maskToBinaryGroups(prefix) {
  let html = '';
  for (let j = 0; j < 32; j++) {
    if (j > 0 && j % 4 === 0) {
      if (j % 8 === 0) {
        html += '. ';
      } else {
        html += ' ';
      }
    }
    const bit = j < prefix ? 1 : 0;
    if (j < prefix) {
      html += `<span class="bit-one">1</span>`;
    } else {
      html += `<span class="bit-zero">0</span>`;
    }
  }
  return html;
}

function showP7InvalidIpModal(ipInt, prefix) {
  const binaryIp = toBinaryGroups(ipInt, prefix, true);
  const binaryMask = maskToBinaryGroups(prefix);
  
  const contentHtml = `
<div style="font-family: var(--font-family); font-size: 0.95rem; line-height: 1.5; color: var(--text-main);">
  <p style="margin-bottom: 0.75rem; color: #fb7185; font-weight: 700;">Given IP address not a network address. Not ALL hosts bits are 0s as shown. You MUST use a network address to subnet</p>
  <div style="font-family: var(--font-mono); font-size: 0.85rem; line-height: 1.7; background: rgba(0, 0, 0, 0.45); padding: 0.75rem; border-radius: var(--radius-sm); border: 1px solid var(--border-glass); white-space: pre; overflow-x: auto; text-align: left;">IP address:  ${binaryIp}\nSubnet mask: ${binaryMask}</div>
</div>`;

  showP4Modal("Invalid Network Address", contentHtml, [
    {
      text: "Try Again",
      class: "btn-primary",
      onClick: () => {
        const input = p7State.requirementType === 'networks' ? 
          document.getElementById('input-p7-net-ip') : 
          document.getElementById('input-p7-host-ip');
        if (input) {
          input.focus();
        }
      }
    }
  ]);
}

function resetPage7() {
  p7State.requirementType = null;
  p7State.givenIpStr = '';
  p7State.givenPrefix = 24;
  p7State.targetCount = 0;
  p7State.quizStepIndex = 1;
  p7State.tableStep = 0;
  
  // Reset inputs
  document.getElementById('input-p7-net-ip').value = '';
  document.getElementById('input-p7-net-subnets').value = '';
  document.getElementById('input-p7-host-ip').value = '';
  document.getElementById('input-p7-host-hosts').value = '';
  
  ['a', 'b', 'c', 'd'].forEach(id => {
    const input = document.getElementById(`input-p7-${id}`);
    if (input) {
      input.value = '';
      input.readOnly = false;
      input.disabled = false;
      input.classList.remove('correct');
    }
    const btn = document.getElementById(`btn-check-p7-${id}`);
    if (btn) btn.disabled = false;
  });
  
  // Show / Hide containers
  const p7MainHeader = document.getElementById('p7-main-header');
  if (p7MainHeader) p7MainHeader.style.display = 'block';
  document.getElementById('p7-setup-container').style.display = 'block';
  document.getElementById('p7-form-nets').style.display = 'none';
  document.getElementById('p7-form-hosts').style.display = 'none';
  document.getElementById('p7-requirement-display').style.display = 'none';
  document.getElementById('p7-quiz-container').style.display = 'none';
  document.getElementById('p7-table-container').style.display = 'none';
  document.getElementById('p7-completed-card').style.display = 'none';
  
  document.getElementById('btn-prev-page-p7').innerText = "← Return to Choice";
}

function initPage7() {
  resetPage7();
}

function submitNetworksRequirement() {
  const ipInputVal = document.getElementById('input-p7-net-ip').value;
  const subnetsInputVal = document.getElementById('input-p7-net-subnets').value;
  
  if (!ipInputVal || !subnetsInputVal) {
    showP4Modal("Missing Info", "Please enter both the network address and the number of subnets.", [
      { text: "OK", class: "btn-primary" }
    ]);
    return;
  }
  
  const N = parseInt(subnetsInputVal, 10);
  if (isNaN(N) || N < 2) {
    showP4Modal("Invalid Requirement", "The number of subnets to create must be 2 or above. If 1 network, then no need to subnet, just use the network given.", [
      {
        text: "OK",
        class: "btn-primary",
        onClick: () => {
          document.getElementById('input-p7-net-subnets').focus();
        }
      }
    ]);
    return;
  }
  
  const parsed = parseIpAndPrefix(ipInputVal);
  if (!parsed) {
    showP4Modal("Format Error", "Please enter a valid network address in format: IP/CIDR (e.g. 192.168.1.0/24)", [
      {
        text: "OK",
        class: "btn-primary",
        onClick: () => {
          document.getElementById('input-p7-net-ip').focus();
        }
      }
    ]);
    return;
  }
  
  p7State.requirementType = 'networks'; // Temp set to get correct focus in invalid IP modal
  if (!validateNetworkAddress(parsed.ipInt, parsed.prefix)) {
    showP7InvalidIpModal(parsed.ipInt, parsed.prefix);
    return;
  }
  
  // 2^b >= N
  let b = 0;
  while (Math.pow(2, b) < N) {
    b++;
  }
  
  const newPrefix = parsed.prefix + b;
  const zeroBits = 32 - newPrefix;
  
  if (newPrefix > 30) {
    showP4Modal("Subnet Error", "The requested requirement cannot be supported within the given address block prefix size. The subnet mask cannot exceed /30.", [
      { text: "OK", class: "btn-primary" }
    ]);
    return;
  }
  
  const hostsPerSubnet = Math.pow(2, zeroBits) - 2;
  if (hostsPerSubnet > 126) {
    showP4Modal("Class B Subnetting", "Your requirement will result in class B subnetting, which is beyond the scope of this training.", [
      {
        text: "OK",
        class: "btn-primary",
        onClick: () => {
          document.getElementById('input-p7-net-subnets').focus();
        }
      }
    ]);
    return;
  }
  
  p7State.givenIpStr = parsed.ipStr;
  p7State.givenPrefix = parsed.prefix;
  p7State.targetCount = N;
  p7State.borrowedBits = b;
  p7State.subnetsCreated = Math.pow(2, b);
  p7State.newPrefix = newPrefix;
  p7State.ipAddressesCount = Math.pow(2, zeroBits);
  p7State.hostsPerSubnet = hostsPerSubnet;
  
  p7State.quizStepIndex = 1;
  p7State.expectedOrder = ['b', 'a', 'c', 'd'];
  
  // Show requirement sentence
  const reqDisp = document.getElementById('p7-requirement-display');
  reqDisp.style.display = 'block';
  reqDisp.innerHTML = `Your requirement: Subnet <strong>${parsed.ipStr}/${parsed.prefix}</strong> to support <strong>${N}</strong> networks.`;
  
  // Hide form, show quiz
  const p7MainHeader = document.getElementById('p7-main-header');
  if (p7MainHeader) p7MainHeader.style.display = 'none';
  document.getElementById('p7-form-nets').style.display = 'none';
  document.getElementById('p7-quiz-container').style.display = 'flex';
  
  document.getElementById('btn-prev-page-p7').innerText = "← Return to Choice";
}

function submitHostsRequirement() {
  const ipInputVal = document.getElementById('input-p7-host-ip').value;
  const hostsInputVal = document.getElementById('input-p7-host-hosts').value;
  
  if (!ipInputVal || !hostsInputVal) {
    showP4Modal("Missing Info", "Please enter both the network address and the number of hosts.", [
      { text: "OK", class: "btn-primary" }
    ]);
    return;
  }
  
  const H = parseInt(hostsInputVal, 10);
  if (isNaN(H) || H < 1) {
    showP4Modal("Invalid Requirement", "Please enter a valid number of hosts (1 or more).", [
      {
        text: "OK",
        class: "btn-primary",
        onClick: () => {
          document.getElementById('input-p7-host-hosts').focus();
        }
      }
    ]);
    return;
  }
  
  if (H > 126) {
    showP4Modal("Class B Subnetting", "Your requirement will result in class B subnetting, which is beyond the scope of this training.", [
      {
        text: "OK",
        class: "btn-primary",
        onClick: () => {
          document.getElementById('input-p7-host-hosts').focus();
        }
      }
    ]);
    return;
  }
  
  const parsed = parseIpAndPrefix(ipInputVal);
  if (!parsed) {
    showP4Modal("Format Error", "Please enter a valid network address in format: IP/CIDR (e.g. 192.168.1.0/24)", [
      {
        text: "OK",
        class: "btn-primary",
        onClick: () => {
          document.getElementById('input-p7-host-ip').focus();
        }
      }
    ]);
    return;
  }
  
  p7State.requirementType = 'hosts'; // Temp set to get correct focus in invalid IP modal
  if (!validateNetworkAddress(parsed.ipInt, parsed.prefix)) {
    showP7InvalidIpModal(parsed.ipInt, parsed.prefix);
    return;
  }
  
  // 2^h - 2 >= H
  let h = 2;
  while (Math.pow(2, h) - 2 < H) {
    h++;
  }
  
  const newPrefix = 32 - h;
  const b = newPrefix - parsed.prefix;
  
  if (b < 0) {
    showP4Modal("Subnet Error", `The requested host count (${H}) requires a block size larger than the given network prefix (/${parsed.prefix}). Cannot subnet.`, [
      { text: "OK", class: "btn-primary" }
    ]);
    return;
  }
  
  if (newPrefix > 30) {
    showP4Modal("Subnet Error", "The requested requirement cannot be supported within the given address block prefix size. The subnet mask cannot exceed /30.", [
      { text: "OK", class: "btn-primary" }
    ]);
    return;
  }
  
  const subnetsCreated = Math.pow(2, b);
  
  p7State.givenIpStr = parsed.ipStr;
  p7State.givenPrefix = parsed.prefix;
  p7State.targetCount = H;
  p7State.borrowedBits = b;
  p7State.subnetsCreated = subnetsCreated;
  p7State.newPrefix = newPrefix;
  p7State.ipAddressesCount = Math.pow(2, h);
  p7State.hostsPerSubnet = Math.pow(2, h) - 2;
  
  p7State.quizStepIndex = 1;
  p7State.expectedOrder = ['d', 'c', 'a', 'b'];
  
  // Show requirement sentence
  const reqDisp = document.getElementById('p7-requirement-display');
  reqDisp.style.display = 'block';
  reqDisp.innerHTML = `Your requirement: Subnet <strong>${parsed.ipStr}/${parsed.prefix}</strong> to support <strong>${H}</strong> hosts in each network.`;
  
  // Hide form, show quiz
  const p7MainHeader = document.getElementById('p7-main-header');
  if (p7MainHeader) p7MainHeader.style.display = 'none';
  document.getElementById('p7-form-hosts').style.display = 'none';
  document.getElementById('p7-quiz-container').style.display = 'flex';
  
  document.getElementById('btn-prev-page-p7').innerText = "← Return to Choice";
}

function checkAnswerP7(stmtId) {
  const input = document.getElementById(`input-p7-${stmtId}`);
  if (!input || input.readOnly) return;
  
  const rawValue = input.value.trim();
  const normalizedValue = rawValue.replace(/\s+/g, '').toLowerCase();
  
  // 1. Order check
  const expectedStmt = p7State.expectedOrder[p7State.quizStepIndex - 1];
  if (stmtId !== expectedStmt) {
    showWrongOrderModalP7(stmtId);
    return;
  }
  
  // 2. Value validation
  let isCorrect = false;
  if (stmtId === 'b') {
    const directAns = p7State.subnetsCreated.toString();
    const formulaAns = `2^${p7State.borrowedBits}=${p7State.subnetsCreated}`;
    isCorrect = (normalizedValue === directAns || normalizedValue === formulaAns);
  } else if (stmtId === 'a') {
    isCorrect = (normalizedValue === p7State.borrowedBits.toString());
  } else if (stmtId === 'c') {
    if (!rawValue.includes('/')) {
      showP4Modal("Format Error", "subnet mask must include '/'", [
        {
          text: "OK",
          class: "btn-primary",
          onClick: () => {
            input.focus();
          }
        }
      ]);
      return;
    }
    const directAns = `/${p7State.newPrefix}`;
    const formulaAns1 = `/${p7State.givenPrefix}+${p7State.borrowedBits}=/${p7State.newPrefix}`;
    const formulaAns2 = `${p7State.givenPrefix}+${p7State.borrowedBits}=/${p7State.newPrefix}`;
    isCorrect = (normalizedValue === directAns || normalizedValue === formulaAns1.replace(/\s+/g, '') || normalizedValue === formulaAns2.replace(/\s+/g, ''));
  } else if (stmtId === 'd') {
    const directAns = p7State.ipAddressesCount.toString();
    const zeroBits = 32 - p7State.newPrefix;
    const formulaAns = `2^${zeroBits}=${p7State.ipAddressesCount}`;
    isCorrect = (normalizedValue === directAns || normalizedValue === formulaAns);
  }
  
  if (isCorrect) {
    input.readOnly = true;
    input.classList.add('correct');
    const checkBtn = document.getElementById(`btn-check-p7-${stmtId}`);
    if (checkBtn) checkBtn.disabled = true;
    
    p7State.quizStepIndex++;
    
    if (p7State.quizStepIndex > 4) {
      // Done with quiz statements, move to table step!
      // Keep quiz container visible as requested
      
      // Check if subnetsCreated > 8
      if (p7State.subnetsCreated > 8) {
        // Prompt for number of rows
        const modalHtml = `
        <div style="font-family: var(--font-family); font-size: 0.95rem; line-height: 1.5; color: var(--text-main);">
          <p style="margin-bottom: 0.75rem;">Number of subnets created is ${p7State.subnetsCreated}. You only need to write out the number of subnets that you actually need. So how many subnets do you actually need?</p>
          <div style="display: flex; gap: 0.75rem; align-items: center; margin-top: 1rem;">
            <input type="number" id="p7-rows-prompt-input" class="p7-input" style="width: 100px;" min="1" value="8">
          </div>
        </div>`;
        
        showP4Modal("Subnets Count Required", modalHtml, [
          {
            text: "Submit",
            class: "btn-primary",
            onClick: () => {
              const rInput = document.getElementById('p7-rows-prompt-input');
              let rVal = parseInt(rInput.value, 10);
              if (isNaN(rVal) || rVal < 1) {
                rVal = 8;
              }
              initP7InteractiveTable(rVal);
            }
          }
        ]);
      } else {
        initP7InteractiveTable(p7State.subnetsCreated);
      }
    }
  } else {
    showWrongAnswerValueModalP7(stmtId, rawValue);
  }
}

function showWrongOrderModalP7(stmtId) {
  triggerP7ModalForStep(stmtId);
}

function showWrongAnswerValueModalP7(stmtId, rawValue) {
  triggerP7ModalForStep(stmtId);
}

function triggerP7ModalForStep(checkedStmtId) {
  const stepIndex = p7State.quizStepIndex;
  const expectedStmt = p7State.expectedOrder[stepIndex - 1];
  
  let hintTitle = "Hint";
  let hintBodyHtml = "";
  let furtherHintBodyHtml = "";
  
  if (p7State.requirementType === 'networks') {
    if (stepIndex === 1) {
      hintBodyHtml = `this is to support <span class="networks-blink">a specific number of networks</span> so (b) should be answered first.`;
      furtherHintBodyHtml = `what is the power of 2 number that is bigger than ${p7State.targetCount} and closest to ${p7State.targetCount}?`;
    } else if (stepIndex === 2) {
      hintBodyHtml = `we need to determine the <span class="highlight-blink-cyan">number of borrowed bits</span> next, since the number of subnets (${p7State.subnetsCreated}) was determined in (b).`;
      furtherHintBodyHtml = `since 2<sup>(num of borrowed bits)</sup> = ${p7State.subnetsCreated}, and 2<sup>${p7State.borrowedBits}</sup> = ${p7State.subnetsCreated}, what is the number of borrowed bits?`;
    } else if (stepIndex === 3) {
      hintBodyHtml = `statement (c) is the <span class="highlight-blink-cyan">new subnet mask</span>, which should be answered next using the borrowed bits from (a).`;
      furtherHintBodyHtml = `the new mask is the given mask /${p7State.givenPrefix} plus the ${p7State.borrowedBits} borrowed bits. What is ${p7State.givenPrefix} + ${p7State.borrowedBits}?`;
    } else if (stepIndex === 4) {
      hintBodyHtml = `how many zeros are there in a /${p7State.newPrefix} subnet mask?`;
      const zeroBits = 32 - p7State.newPrefix;
      furtherHintBodyHtml = `since the new mask is /${p7State.newPrefix}, it has 32 - ${p7State.newPrefix} = ${zeroBits} zeros. What is 2<sup>${zeroBits}</sup>?`;
    }
  } else { // Hosts
    if (stepIndex === 1) {
      hintBodyHtml = `this is to support a <span class="networks-blink">specific number of hosts</span> so (d) should be answered first.`;
      const neededIPs = p7State.targetCount + 2;
      furtherHintBodyHtml = `what is the power of 2 number that is bigger than ${p7State.targetCount}+2=${neededIPs} and closest to ${neededIPs}?`;
    } else if (stepIndex === 2) {
      const zeroBits = 32 - p7State.newPrefix;
      hintBodyHtml = `there are ${zeroBits} zeros in the new subnet mask from (d). So what is the new subnet mask?`;
      furtherHintBodyHtml = `the new subnet mask prefix is 32 - ${zeroBits} zeros = /${p7State.newPrefix}.`;
    } else if (stepIndex === 3) {
      hintBodyHtml = `after having determined the new mask, which remaining statement can we answer?`;
      furtherHintBodyHtml = `how many borrowed bits when subnet mask changes from /${p7State.givenPrefix} (given) to /${p7State.newPrefix} (as in statement (c))?`;
    } else if (stepIndex === 4) {
      hintBodyHtml = `how many subnets are created when we borrow ${p7State.borrowedBits} bits?`;
      furtherHintBodyHtml = `since the number of borrowed bits is ${p7State.borrowedBits}, what is 2<sup>${p7State.borrowedBits}</sup>?`;
    }
  }
  
  showP7WrongAnswerModal(checkedStmtId, hintTitle, hintBodyHtml, furtherHintBodyHtml);
}

function showP7WrongAnswerModal(checkedStmtId, hintTitle, hintBodyHtml, furtherHintBodyHtml) {
  showP4Modal("Wrong Answer", "Either answer is wrong or wrong statement is being answered.", [
    {
      text: "Try Again",
      class: "btn-secondary",
      onClick: () => {
        const input = document.getElementById(`input-p7-${checkedStmtId}`);
        if (input) {
          input.value = '';
          input.focus();
        }
      }
    },
    {
      text: "Hint",
      class: "btn-primary",
      transitionToNewModal: true,
      onClick: () => {
        showP4Modal(hintTitle, hintBodyHtml, [
          {
            text: "OK",
            class: "btn-secondary",
            onClick: () => {
              clearAllP7Inputs();
            }
          },
          {
            text: "Further Hint",
            class: "btn-primary",
            transitionToNewModal: true,
            onClick: () => {
              showP4Modal("Further Hint", furtherHintBodyHtml, [
                {
                  text: "OK",
                  class: "btn-primary",
                  onClick: () => {
                    clearAllP7Inputs();
                  }
                }
              ]);
            }
          }
        ]);
      }
    }
  ]);
}

function initP7InteractiveTable(R) {
  p7State.rowsCount = R;
  
  // Clear body
  const tbody = document.getElementById('p7-subnet-table-body');
  if (!tbody) return;
  tbody.innerHTML = '';
  
  // Render empty rows
  for (let i = 0; i < R; i++) {
    const tr = document.createElement('tr');
    tr.id = `p7-row-tr-${i}`;
    
    for (let col = 0; col < 5; col++) {
      const td = document.createElement('td');
      td.id = `p7-cell-td-${i}-${col}`;
      
      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'p7-table-input';
      input.id = `p7-input-${i}-${col}`;
      input.dataset.row = i;
      input.dataset.col = col;
      input.autocomplete = 'off';
      
      // Event listeners
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          checkP7TableCell(i, col);
        }
      });
      
      td.appendChild(input);
      
      if (col < 4) {
        td.style.borderRight = '1px solid rgba(255, 255, 255, 0.04)';
      }
      td.style.padding = '0.65rem 0.5rem';
      
      tr.appendChild(td);
    }
    
    tbody.appendChild(tr);
  }
  
  // Generate sequence
  const seq = [];
  seq.push({ row: 0, col: 0 });
  for (let i = 1; i < R; i++) {
    seq.push({ row: i, col: 0 });
  }
  for (let i = 0; i < R; i++) {
    seq.push({ row: i, col: 1 });
  }
  for (let i = 0; i < R; i++) {
    seq.push({ row: i, col: 4 });
  }
  for (let i = 0; i < R; i++) {
    seq.push({ row: i, col: 2 });
  }
  for (let i = 0; i < R; i++) {
    seq.push({ row: i, col: 3 });
  }
  
  p7State.tableCellsSequence = seq;
  p7State.tableStep = 0;
  
  // Show table container
  document.getElementById('p7-table-container').style.display = 'block';
  
  updateP7TableActiveCell();
}

function updateP7TableActiveCell() {
  const inputs = document.querySelectorAll('.p7-table-input');
  inputs.forEach(input => {
    input.classList.remove('active');
  });
  
  const cells = document.querySelectorAll('#p7-subnet-table-body td');
  cells.forEach(cell => {
    cell.classList.remove('relation-source', 'relation-target');
  });
  
  if (p7State.tableStep >= p7State.tableCellsSequence.length) {
    // Done!
    document.getElementById('p7-completed-card').style.display = 'block';
    document.getElementById('p7-completed-card').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    return;
  }
  
  const activeCoord = p7State.tableCellsSequence[p7State.tableStep];
  const activeInput = document.getElementById(`p7-input-${activeCoord.row}-${activeCoord.col}`);
  const activeTd = document.getElementById(`p7-cell-td-${activeCoord.row}-${activeCoord.col}`);
  
  if (activeInput) {
    activeInput.classList.add('active');
    activeInput.focus();
  }
  
  if (activeTd) {
    activeTd.classList.add('relation-target');
  }
  
  // Reference highlights
  const row = activeCoord.row;
  const col = activeCoord.col;
  
  if (col === 4) { // Broadcast
    if (row < p7State.subnetsCreated - 1) {
      const refTd = document.getElementById(`p7-cell-td-${row + 1}-1`);
      if (refTd) refTd.classList.add('relation-source');
    }
  } else if (col === 2) { // 1st Usable
    const refTd = document.getElementById(`p7-cell-td-${row}-1`);
    if (refTd) refTd.classList.add('relation-source');
  } else if (col === 3) { // Last Usable
    const refTd = document.getElementById(`p7-cell-td-${row}-4`);
    if (refTd) refTd.classList.add('relation-source');
  }
}

function checkP7TableCell(row, col) {
  const inputEl = document.getElementById(`p7-input-${row}-${col}`);
  if (!inputEl || inputEl.readOnly || inputEl.disabled) return;
  
  const userVal = inputEl.value.trim();
  const activeCoord = p7State.tableCellsSequence[p7State.tableStep];
  
  // 1. Check sequence
  if (row !== activeCoord.row || col !== activeCoord.col) {
    showP4Modal("Wrong Sequence", "You must fill in the table in the correct sequence. The active cell is highlighted in blinking orange.", [
      {
        text: "OK",
        class: "btn-primary",
        onClick: () => {
          updateP7TableActiveCell();
        }
      }
    ]);
    inputEl.value = '';
    return;
  }
  
  // 2. Validate value
  const baseIpInt = ipToInt(p7State.givenIpStr);
  const IP_count = p7State.ipAddressesCount;
  let isCorrect = false;
  
  const normalizedUserVal = userVal.replace(/\s+/g, '').toLowerCase();
  
  if (col === 0) { // S/N
    isCorrect = (normalizedUserVal === row.toString());
  } else if (col === 1) { // Subnet ID or NW Address
    const correctIp = intToIp(baseIpInt + row * IP_count);
    const correctFull = correctIp + "/" + p7State.newPrefix;
    if (!userVal.includes('/')) {
      showP4Modal("Format Error", "subnet ID or NW Address must include the new subnet mask prefix (e.g. /" + p7State.newPrefix + ")", [
        {
          text: "OK",
          class: "btn-primary",
          onClick: () => {
            inputEl.focus();
          }
        }
      ]);
      return;
    }
    const normalizedCorrect = correctFull.replace(/\s+/g, '').toLowerCase();
    isCorrect = (normalizedUserVal === normalizedCorrect);
  } else if (col === 2) { // 1st Usable
    const correctIp = intToIp(baseIpInt + row * IP_count + 1);
    isCorrect = (normalizedUserVal === correctIp.replace(/\s+/g, '').toLowerCase());
  } else if (col === 3) { // Last Usable
    const correctIp = intToIp(baseIpInt + row * IP_count + IP_count - 2);
    isCorrect = (normalizedUserVal === correctIp.replace(/\s+/g, '').toLowerCase());
  } else if (col === 4) { // Broadcast
    const correctIp = intToIp(baseIpInt + row * IP_count + IP_count - 1);
    isCorrect = (normalizedUserVal === correctIp.replace(/\s+/g, '').toLowerCase());
  }
  
  if (isCorrect) {
    inputEl.classList.remove('active');
    inputEl.classList.add('completed');
    inputEl.readOnly = true;
    
    // Set formatted text exactly
    if (col === 1) {
      inputEl.value = intToIp(baseIpInt + row * IP_count) + " /" + p7State.newPrefix;
    } else if (col === 0) {
      inputEl.value = row.toString();
    } else if (col === 2) {
      inputEl.value = intToIp(baseIpInt + row * IP_count + 1);
    } else if (col === 3) {
      inputEl.value = intToIp(baseIpInt + row * IP_count + IP_count - 2);
    } else if (col === 4) {
      inputEl.value = intToIp(baseIpInt + row * IP_count + IP_count - 1);
    }
    
    p7State.tableStep++;
    updateP7TableActiveCell();
  } else {
    // Dynamic hints
    let hintText = "";
    if (col === 0) {
      if (row === 0) {
        hintText = "Always start from subnet 0.";
      } else {
        hintText = `Fill in the next sequential subnet number (e.g., ${row}).`;
      }
    } else if (col === 1) {
      if (row === 0) {
        hintText = `The first subnet ID or NW Address is always the given network address (e.g., ${p7State.givenIpStr}/${p7State.newPrefix}).`;
      } else {
        const prevId = intToIp(baseIpInt + (row - 1) * IP_count);
        hintText = `Each subnet ID or NW Address increases by the number of IP addresses in each subnet (${IP_count}) from the previous subnet ID or NW Address. Try calculating ${prevId} + ${IP_count}.`;
      }
    } else if (col === 4) { // Broadcast
      if (row === p7State.subnetsCreated - 1) {
        hintText = "BC address for last subnet can be found by adding the number of IPs to the BC address of previous subnet";
      } else if (row < p7State.subnetsCreated - 1) {
        const nextSubnetID = intToIp(baseIpInt + (row + 1) * IP_count);
        hintText = `The broadcast address is one IP address before the next subnet ID or NW Address (e.g., ${nextSubnetID} - 1).`;
      } else {
        hintText = "BC address can be found by adding the number of IPs to the BC address of previous subnet";
      }
    } else if (col === 2) { // 1st Usable
      const subId = intToIp(baseIpInt + row * IP_count);
      hintText = `The 1st Usable address is one IP address after the subnet ID or NW Address (e.g., ${subId} + 1).`;
    } else if (col === 3) { // Last Usable
      const bcId = intToIp(baseIpInt + row * IP_count + IP_count - 1);
      hintText = `The Last Usable address is one IP address before the broadcast address (e.g., ${bcId} - 1).`;
    }
    
    showP4Modal("Wrong Value", `The value entered is incorrect.<br/><br/><strong>Hint:</strong> ${hintText}`, [
      {
        text: "Try Again",
        class: "btn-primary",
        onClick: () => {
          inputEl.value = '';
          inputEl.focus();
        }
      }
    ]);
  }
}

function clearAllP7Inputs() {
  ['a', 'b', 'c', 'd'].forEach(id => {
    const input = document.getElementById(`input-p7-${id}`);
    if (input && !input.readOnly) {
      input.value = '';
    }
  });
}

// Bind Page 7 specific UI events
function bindPage7Events() {
  document.getElementById('btn-p7-type-nets').addEventListener('click', () => {
    document.getElementById('p7-setup-container').style.display = 'none';
    document.getElementById('p7-form-nets').style.display = 'block';
    document.getElementById('input-p7-net-ip').focus();
  });
  
  document.getElementById('btn-p7-type-hosts').addEventListener('click', () => {
    document.getElementById('p7-setup-container').style.display = 'none';
    document.getElementById('p7-form-hosts').style.display = 'block';
    document.getElementById('input-p7-host-ip').focus();
  });
  
  document.getElementById('btn-p7-net-back').addEventListener('click', () => {
    resetPage7();
  });
  
  document.getElementById('btn-p7-host-back').addEventListener('click', () => {
    resetPage7();
  });
  
  document.getElementById('btn-p7-net-submit').addEventListener('click', () => {
    submitNetworksRequirement();
  });
  
  document.getElementById('btn-p7-host-submit').addEventListener('click', () => {
    submitHostsRequirement();
  });
  
  document.getElementById('btn-restart-p7').addEventListener('click', () => {
    resetPage7();
  });
  
  document.getElementById('btn-back-home-p7').addEventListener('click', () => {
    const page7 = document.getElementById('page-7');
    if (page7) page7.classList.remove('active');
    page1.classList.add('active');
  });
  
  document.getElementById('btn-prev-page-p7').addEventListener('click', () => {
    if (document.getElementById('p7-setup-container').style.display === 'none') {
      resetPage7();
    } else {
      const page7 = document.getElementById('page-7');
      if (page7) page7.classList.remove('active');
      page6.classList.add('active');
      initTableTutorial();
    }
  });
  
  // Enter key in setup forms
  document.getElementById('input-p7-net-ip').addEventListener('keyup', (e) => {
    if (e.key === 'Enter') document.getElementById('input-p7-net-subnets').focus();
  });
  document.getElementById('input-p7-net-subnets').addEventListener('keyup', (e) => {
    if (e.key === 'Enter') submitNetworksRequirement();
  });
  
  document.getElementById('input-p7-host-ip').addEventListener('keyup', (e) => {
    if (e.key === 'Enter') document.getElementById('input-p7-host-hosts').focus();
  });
  document.getElementById('input-p7-host-hosts').addEventListener('keyup', (e) => {
    if (e.key === 'Enter') submitHostsRequirement();
  });
  
  // Bind Quiz Checks
  ['a', 'b', 'c', 'd'].forEach(id => {
    const btn = document.getElementById(`btn-check-p7-${id}`);
    if (btn) {
      btn.addEventListener('click', () => checkAnswerP7(id));
    }
    const input = document.getElementById(`input-p7-${id}`);
    if (input) {
      input.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
          checkAnswerP7(id);
        }
      });
    }
  });
}

// Bind Page 7 setup events on load
document.addEventListener('DOMContentLoaded', () => {
  bindPage7Events();
});

