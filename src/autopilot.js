/**
 * Autopilot for Video Presentation
 * Triggers steps sequentially using the Right Arrow key.
 */

class Autopilot {
  constructor() {
    this.currentStep = 0;
    this.steps = [
      this.step1_introScroll.bind(this),
      this.step2_accessibilityToggle.bind(this),
      this.step3_openRightCheck.bind(this),
      this.step4_fillRightCheck.bind(this),
      this.step5_openPollingStation.bind(this),
      this.step6_fillPollingStation.bind(this),
      this.step7_openChecklist.bind(this),
      this.step8_fillChecklist.bind(this),
      this.step9_openLearningPlatform.bind(this),
      this.step10_openAIChat.bind(this),
      this.step11_chatAI.bind(this),
      this.step12_conclusion.bind(this)
    ];

    document.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        this.nextStep();
      }
    });

    console.log("🚀 Autopilot initialized. Press [Right Arrow] to advance steps.");
  }

  nextStep() {
    if (this.currentStep < this.steps.length) {
      console.log(`Executing step ${this.currentStep + 1}`);
      this.steps[this.currentStep]();
      this.currentStep++;
    } else {
      console.log("Presentation finished.");
    }
  }

  // --- Utilities ---

  async sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async simulateTyping(inputElement, text) {
    inputElement.focus();
    inputElement.style.boxShadow = "0 0 0 3px rgba(0, 123, 255, 0.4)";
    inputElement.value = "";
    await this.sleep(300); // Wait after focusing
    for (let i = 0; i < text.length; i++) {
      inputElement.value += text[i];
      inputElement.dispatchEvent(new Event('input', { bubbles: true }));
      await this.sleep(Math.random() * 120 + 80); // Slower, 80-200ms per char
    }
    await this.sleep(300); // Wait after typing
    inputElement.dispatchEvent(new Event('change', { bubbles: true }));
    inputElement.style.boxShadow = "";
    inputElement.blur();
  }

  async simulateSelect(selectElement, targetValue) {
    selectElement.focus();
    selectElement.style.boxShadow = "0 0 0 3px rgba(0, 123, 255, 0.4)";
    await this.sleep(500); // Initial delay to show focus

    const options = Array.from(selectElement.options);
    const targetIndex = options.findIndex(o => o.value === targetValue);
    
    if (targetIndex !== -1) {
      let currentIndex = selectElement.selectedIndex;
      if (currentIndex < 0) currentIndex = 0;
      
      const direction = targetIndex >= currentIndex ? 1 : -1;
      
      // Simulate scrolling through options
      while (currentIndex !== targetIndex) {
        currentIndex += direction;
        selectElement.selectedIndex = currentIndex;
        selectElement.dispatchEvent(new Event('change', { bubbles: true }));
        await this.sleep(250); // Pause on each option briefly
      }
    }

    await this.sleep(500); // Wait after selecting
    selectElement.style.boxShadow = "";
    selectElement.blur();
  }

  simulateClick(element) {
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => {
        element.style.boxShadow = "0 0 0 4px rgba(0, 123, 255, 0.5)";
        element.style.transform = "scale(0.95)";
        element.style.transition = "transform 0.1s ease";
        setTimeout(() => {
          element.style.boxShadow = "";
          element.style.transform = "scale(1)";
          element.click();
        }, 200);
      }, 300); // Wait for scroll to finish
    }
  }

  // --- Steps ---

  // 1: Scroll down to fast-card grid (Частина 1)
  async step1_introScroll() {
    const cards = document.querySelector(".fast-card-grid");
    if (cards) {
      cards.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  // 2: Click accessibility button and click it back
  async step2_accessibilityToggle() {
    const btn = document.getElementById("btn-accessibility");
    if (btn) {
      this.simulateClick(btn);
      await this.sleep(2500);
      this.simulateClick(btn);
    }
  }

  // 3: Navigate to voting right check
  async step3_openRightCheck() {
    window.location.hash = "#/voting-right-check";
  }

  // 4: Fill form
  async step4_fillRightCheck() {
    await this.sleep(600);
    const form = document.getElementById("right-check-form");
    if (!form) return;
    
    form.scrollIntoView({ behavior: "smooth", block: "center" });
    await this.sleep(1000);

    const citizenship = document.getElementById("rc-citizenship");
    if (citizenship) await this.simulateSelect(citizenship, "ua");
    
    await this.sleep(500);
    const dob = document.getElementById("rc-dob");
    if (dob) { 
      dob.focus();
      dob.style.boxShadow = "0 0 0 3px rgba(0, 123, 255, 0.4)";
      await this.sleep(500);
      dob.value = "2000-01-01"; 
      dob.dispatchEvent(new Event('change')); 
      await this.sleep(500);
      dob.style.boxShadow = "";
      dob.blur();
    }
    
    await this.sleep(500);
    const electionType = document.getElementById("rc-election-type");
    if (electionType) await this.simulateSelect(electionType, "local");

    await this.sleep(500);
    const address = document.getElementById("rc-address");
    if (address) {
       await this.simulateTyping(address, "Київ");
       await this.sleep(1500); // Wait for autocomplete suggestions
       const firstResult = document.querySelector("#rc-autocomplete-list li");
       if (firstResult) {
           this.simulateClick(firstResult);
           await this.sleep(800);
       }
    }

    await this.sleep(500);
    const btnSubmit = form.querySelector("button[type='submit']");
    this.simulateClick(btnSubmit);
  }

  // 5: Navigate to polling station
  async step5_openPollingStation() {
    window.location.hash = "#/polling-station";
  }

  // 6: Fill polling station form
  async step6_fillPollingStation() {
    await this.sleep(800);
    const oblast = document.getElementById("st-oblast");
    if (oblast) await this.simulateSelect(oblast, "м. Київ");

    await this.sleep(500);
    const settlement = document.getElementById("st-settlement");
    if (settlement) await this.simulateTyping(settlement, "м. Київ");

    await this.sleep(500);
    const street = document.getElementById("st-street");
    if (street) await this.simulateTyping(street, "Хрещатик");

    await this.sleep(500);
    const building = document.getElementById("st-building");
    if (building) await this.simulateTyping(building, "10");

    await this.sleep(800);
    const btnSubmit = document.querySelector("#station-locator-form button[type='submit']");
    this.simulateClick(btnSubmit);
  }

  // 7: Navigate to checklist
  async step7_openChecklist() {
    window.location.hash = "#/checklist";
  }

  // 8: Check a few boxes
  async step8_fillChecklist() {
    await this.sleep(800);
    const checkboxes = document.querySelectorAll('.checklist-group input[type="checkbox"]');
    if (checkboxes.length > 0) {
      this.simulateClick(checkboxes[0]);
      await this.sleep(800);
      this.simulateClick(checkboxes[1]);
    }
  }

  // 9: Navigate to learning platform
  async step9_openLearningPlatform() {
    window.location.hash = "#/learning-platform";
  }

  // 10: Open AI Assistant
  async step10_openAIChat() {
    await this.sleep(800);
    const launcher = document.getElementById("ai-btn-launcher");
    if (launcher) this.simulateClick(launcher);
  }

  // 11: Send chat to AI
  async step11_chatAI() {
    await this.sleep(1200);
    
    const chatInput = document.getElementById("ai-chat-input");
    const sendBtn = document.getElementById("ai-chat-send");
    
    if (chatInput && sendBtn) {
      await this.simulateTyping(chatInput, "Які документи потрібні для голосування?");
      await this.sleep(800);
      this.simulateClick(sendBtn);
    } else {
      const quickBtns = document.querySelectorAll('.quick-ask-btn');
      if (quickBtns.length > 0) {
        this.simulateClick(quickBtns[0]);
      }
    }
  }

  // 12: Conclusion
  async step12_conclusion() {
    window.location.hash = "#/";
    await this.sleep(1000);
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  }
}

new Autopilot();
