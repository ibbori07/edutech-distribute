document.addEventListener('DOMContentLoaded', () => {

  // ---- Main Page Interactions ---- //

  // Search Toggle
  const searchSection = document.getElementById('search-detailed');
  const searchToggleBtn = document.getElementById('search-toggle-btn');
  if (searchSection && searchToggleBtn) {
    searchToggleBtn.addEventListener('click', () => {
      if (searchSection.style.display === 'none') {
        searchSection.style.display = 'block';
        searchToggleBtn.innerHTML = '닫기 <span>▲</span>';
      } else {
        searchSection.style.display = 'none';
        searchToggleBtn.innerHTML = '상세검색 열기 <span>▼</span>';
      }
    });
  }

  // FAQ Accordion
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      item.classList.toggle('active');
    });
  });

  // Partner Slider (Simulated infinite loop)
  const track = document.getElementById('slider-track');
  const prevBtn = document.getElementById('slider-prev');
  const nextBtn = document.getElementById('slider-next');
  let currentSlide = 0;
  
  if (track && prevBtn && nextBtn) {
    // 8 items total, 5 visible. We can move from 0 to 3.
    const maxSlide = 3; 
    
    prevBtn.addEventListener('click', () => {
      if (currentSlide > 0) {
        currentSlide--;
        updateSlider();
      }
    });
    
    nextBtn.addEventListener('click', () => {
      if (currentSlide < maxSlide) {
        currentSlide++;
        updateSlider();
      }
    });
    
    function updateSlider() {
      // item width ~ 144px + 20px gap = 164px
      track.style.transform = `translateX(-${currentSlide * 164}px)`;
    }
  }


  // ---- Signup Flow Interactions ---- //
  const steps = document.querySelectorAll('.step');
  const stepContents = document.querySelectorAll('.step-content');
  
  function goToStep(stepIndex) {
    // Update Stepper
    steps.forEach((step, idx) => {
      step.classList.remove('active', 'completed');
      if (idx < stepIndex) step.classList.add('completed');
      if (idx === stepIndex) step.classList.add('active');
    });
    
    // Update Content
    stepContents.forEach((content, idx) => {
      content.classList.remove('active');
      if (idx === stepIndex) content.classList.add('active');
    });
  }

  // Step 1: Terms
  const termsModal = document.getElementById('terms-modal');
  const termsBody = document.getElementById('terms-modal-body');
  const acceptTermBtn = document.getElementById('accept-term-btn');
  const closeModalBtns = document.querySelectorAll('.close-modal');
  
  let currentTermId = null;

  document.querySelectorAll('.view-terms-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      currentTermId = e.target.dataset.term;
      termsBody.textContent = `${currentTermId} 상세 내용입니다...`;
      termsModal.classList.add('active');
    });
  });

  if (acceptTermBtn) {
    acceptTermBtn.addEventListener('click', () => {
      if (currentTermId) {
        document.getElementById(currentTermId).checked = true;
      }
      termsModal.classList.remove('active');
      checkTerms();
    });
  }

  closeModalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if(termsModal) termsModal.classList.remove('active');
      const authModal = document.getElementById('auth-modal');
      if (authModal) authModal.classList.remove('active');
    });
  });

  const term1 = document.getElementById('term1');
  const term2 = document.getElementById('term2');
  const nextStep1Btn = document.getElementById('next-step1');

  if (term1 && term2) {
    term1.addEventListener('change', checkTerms);
    term2.addEventListener('change', checkTerms);
  }

  function checkTerms() {
    if (term1.checked && term2.checked) {
      nextStep1Btn.removeAttribute('disabled');
    } else {
      nextStep1Btn.setAttribute('disabled', 'true');
    }
  }

  if (nextStep1Btn) {
    nextStep1Btn.addEventListener('click', () => goToStep(1));
  }

  // Step 2: Verification
  const authModal = document.getElementById('auth-modal');
  const simpleAuthBtn = document.getElementById('simple-auth-btn');
  const simulatedSuccessBtn = document.getElementById('simulated-success-btn');

  if (simpleAuthBtn) {
    simpleAuthBtn.addEventListener('click', () => {
      authModal.classList.add('active');
    });
  }

  if (simulatedSuccessBtn) {
    simulatedSuccessBtn.addEventListener('click', () => {
      authModal.classList.remove('active');
      // Populate readonly data
      document.getElementById('user-name').value = '홍길동';
      document.getElementById('user-gender').value = '남성';
      document.getElementById('user-birth').value = '1990-01-01';
      goToStep(2);
    });
  }

  // Step 3: Info Entry
  const pwdInput = document.getElementById('pwd');
  const pwdConfirmInput = document.getElementById('pwd-confirm');
  const pwdMsg = document.getElementById('pwd-msg');
  const togglePwdBtn = document.getElementById('toggle-pwd');

  if (togglePwdBtn && pwdInput) {
    togglePwdBtn.addEventListener('click', () => {
      if (pwdInput.type === 'password') {
        pwdInput.type = 'text';
        togglePwdBtn.textContent = '숨기기';
      } else {
        pwdInput.type = 'password';
        togglePwdBtn.textContent = '보기';
      }
    });
  }

  if (pwdInput && pwdConfirmInput) {
    const checkPassword = () => {
      if (pwdConfirmInput.value === '') {
        pwdMsg.textContent = '';
        return;
      }
      if (pwdInput.value === pwdConfirmInput.value) {
        pwdMsg.textContent = '비밀번호가 일치합니다.';
        pwdMsg.className = 'input-hint success';
      } else {
        pwdMsg.textContent = '비밀번호가 일치하지 않습니다.';
        pwdMsg.className = 'input-hint error';
      }
      checkSignupForm();
    };
    pwdInput.addEventListener('input', checkPassword);
    pwdConfirmInput.addEventListener('input', checkPassword);
  }

  // Timer logic
  const emailReqBtn = document.getElementById('email-req-btn');
  const emailVerifyArea = document.getElementById('email-verify-area');
  const timerText = document.getElementById('timer-text');
  const emailVerifyBtn = document.getElementById('email-verify-btn');
  let timerInterval;

  if (emailReqBtn) {
    emailReqBtn.addEventListener('click', () => {
      emailVerifyArea.style.display = 'flex';
      timerText.style.display = 'block';
      startTimer(299); // 4:59
    });
  }

  function startTimer(duration) {
    clearInterval(timerInterval);
    let timer = duration, minutes, seconds;
    timerInterval = setInterval(() => {
      minutes = parseInt(timer / 60, 10);
      seconds = parseInt(timer % 60, 10);
      minutes = minutes < 10 ? "0" + minutes : minutes;
      seconds = seconds < 10 ? "0" + seconds : seconds;
      timerText.textContent = minutes + ":" + seconds;
      if (--timer < 0) {
        clearInterval(timerInterval);
        timerText.textContent = "00:00";
      }
    }, 1000);
  }

  let isEmailVerified = false;
  if (emailVerifyBtn) {
    emailVerifyBtn.addEventListener('click', () => {
      clearInterval(timerInterval);
      timerText.style.display = 'none';
      emailVerifyBtn.textContent = '인증완료';
      emailVerifyBtn.className = 'btn btn-outline success';
      emailVerifyBtn.setAttribute('disabled', 'true');
      isEmailVerified = true;
      checkSignupForm();
    });
  }

  const signupSubmitBtn = document.getElementById('signup-submit');
  const idInput = document.getElementById('user-id');

  function checkSignupForm() {
    if (pwdInput.value && (pwdInput.value === pwdConfirmInput.value) && isEmailVerified && idInput.value) {
      signupSubmitBtn.removeAttribute('disabled');
    } else {
      signupSubmitBtn.setAttribute('disabled', 'true');
    }
  }

  if (idInput) {
    idInput.addEventListener('input', checkSignupForm);
  }

  // Step 4: Completion
  if (signupSubmitBtn) {
    signupSubmitBtn.addEventListener('click', () => {
      const idVal = idInput.value;
      const maskedId = idVal.substring(0, 3) + '****' + (idVal.split('@')[1] ? '@' + idVal.split('@')[1] : '');
      document.getElementById('completed-id-display').textContent = maskedId;
      goToStep(3);
    });
  }

});
