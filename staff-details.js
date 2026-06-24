
      (function () {
        const modalOverlay = document.createElement('div');
        modalOverlay.className = 'faculty-modal-overlay';
        modalOverlay.setAttribute('role', 'dialog');
        modalOverlay.setAttribute('aria-modal', 'true');
        modalOverlay.setAttribute('aria-hidden', 'true');
        modalOverlay.innerHTML = `
          <div class="faculty-modal-card">
            <div class="faculty-modal-header">
             
              <button type="button" class="faculty-modal-close" aria-label="Close modal" style="margin-left: auto;">X</button>
            </div>
            <div class="faculty-modal-body">
            <div class="faculty-modal-text"></div>
            </div>
          </div>
        `;
        document.body.appendChild(modalOverlay);

        const modalText = modalOverlay.querySelector('.faculty-modal-text');
        const closeButton = modalOverlay.querySelector('.faculty-modal-close');
        const triggers = Array.from(document.querySelectorAll('.faculty-description-text span')).filter((span) => /\bview more\b/i.test(span.textContent));

        function getParagraphText(paragraph) {
          const clone = paragraph.cloneNode(true);
          const viewMoreSpan = clone.querySelector('span');
          if (viewMoreSpan) {
            viewMoreSpan.remove();
          }
          return clone.textContent.trim();
        }

        function openModal(text) {
        //   modalText.textContent = text;
          modalText.innerHTML = text;
          modalOverlay.classList.add('show');
          document.body.classList.add('modal-open');
          modalOverlay.setAttribute('aria-hidden', 'false');
              setTimeout(() => {
                    closeButton.focus({ preventScroll: true });
                }, 100);
        }

        function closeModal() {
          modalOverlay.classList.remove('show');
          document.body.classList.remove('modal-open');
          modalOverlay.setAttribute('aria-hidden', 'true');
        }

        triggers.forEach((trigger) => {
          trigger.setAttribute('tabindex', '0');
          trigger.setAttribute('role', 'button');
        });

        document.addEventListener('click', (event) => {
          const trigger = event.target.closest('.faculty-description-text span');
          if (trigger && triggers.includes(trigger)) {
             event.preventDefault();
            event.stopPropagation();
            const paragraph = trigger.closest('.full-text');

            const box = trigger.closest('.faculty-description-box');
const fullTextElement = box.querySelector('.full-text');

            // const text = paragraph ? getParagraphText(paragraph) : '';
            // if (text) {
            //   openModal(text);
            // }

            if (fullTextElement) {
                    openModal(fullTextElement.innerHTML);
                }

            return;
          }

          if (event.target === modalOverlay || event.target === closeButton) {
            closeModal();
          }
        });

        document.addEventListener('keydown', (event) => {
          if (event.key === 'Escape' && modalOverlay.classList.contains('show')) {
            closeModal();
          }
          if ((event.key === 'Enter' || event.key === ' ') && document.activeElement && triggers.includes(document.activeElement)) {
            event.preventDefault();
            document.activeElement.click();
          }
        });
      })();