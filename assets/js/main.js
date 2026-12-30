var temp;
const parser = new DOMParser();
document.addEventListener('DOMContentLoaded', () => {
  AOS.init({
    offset: 120,
    delay: 0,
    duration: 700,
    easing: 'ease',
    once: false,
    mirror: false,
    anchorPlacement: 'top-bottom',
  });

  // AOS records where each animated element sits when it starts. Web fonts and
  // images finish loading after that and push content down (most on phones),
  // so sections near the bottom never reached their recorded trigger point and
  // stayed invisible. Recalculate once they have loaded.
  window.addEventListener('load', () => AOS.refresh());
  if (document.fonts) {
    document.fonts.ready.then(() => AOS.refresh());
  }

  // On phones the menu is a dropdown: close it once a link is tapped,
  // otherwise it stays open and covers the section it scrolled to.
  const navMenu = document.getElementById('navbarNav');
  navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(navMenu, { toggle: false }).hide();
      }
    });
  });

  const toastTrigger = document.getElementById('liveToastBtn');
  const toastLiveExample = document.getElementById('liveToast');
  if (toastTrigger) {
    toastTrigger.addEventListener('click', () => {
      const toast = new bootstrap.Toast(toastLiveExample);
      toast.show();
    });
  }

  const modalIdentifier = {
    "Data Management Solutions": "./content/html/data-management.html",
    "Backend DevOps": "./content/html/backend-devops.html",
    "Electronics Design": "./content/html/electronics-design.html",
  };

  const detailsModal = document.getElementById('detailsModal');
  detailsModal.addEventListener('show.bs.modal', async (event) => {
    const button = event.relatedTarget;
    const parentDiv = button.closest('.service');
    const serviceTitle = parentDiv.querySelector('.service-title').textContent;
    const modalTitle = detailsModal.querySelector('.modal-title');
    modalTitle.textContent = serviceTitle;
    const htmlPath = modalIdentifier[serviceTitle];

    try {
      const response = await fetch(htmlPath);
      const data = await response.text();
      const tempElement = document.createElement('div');
      tempElement.innerHTML = data;

      const bodyHTML = tempElement.querySelector("section.body-html");
      const footerHTML = tempElement.querySelector(".footer-html");

      const modalBodyContainer = document.querySelector('#detailsModal .modal-body .container-fluid');
      modalBodyContainer.innerHTML = '';
      const modalFooterContainer = document.querySelector('#detailsModal .modal-footer');
      modalFooterContainer.innerHTML = '';

      if (bodyHTML) {
        modalBodyContainer.appendChild(bodyHTML);
      }
      if (footerHTML) {
        modalFooterContainer.innerHTML = footerHTML.innerHTML;
      }
    } catch (error) {
      console.error('Error fetching data-management.html:', error);
    }
  });

  /**
   * Shows the project cards of one category and hides the rest.
   *
   * The cards are already in index.html (written by scripts/build_work.py),
   * so filtering only toggles Bootstrap's d-none class.
   *
   * @param {string} filterValue - A category from work.json, or "all".
   */
  function showWorks(filterValue) {
    document.querySelectorAll('#work-container .work-item').forEach(card => {
      const visible = filterValue === 'all' || card.dataset.category === filterValue;
      card.classList.toggle('d-none', !visible);
    });
    AOS.refresh(); // card positions changed, so recalculate the scroll animations
  }

  // Use the dropdown item's own text, so labels like "Backend DevOps" keep their capitals.
  function setFilterLabel(filterValue) {
    const item = document.querySelector(`#work-filter-controls a[data-filter="${filterValue}"]`);
    if (item) {
      document.getElementById('filter-btn').textContent = item.textContent.replace(/\s+/g, ' ').trim();
    }
  }

  document.querySelectorAll('a[data-filter]').forEach(filterLink => {
    filterLink.addEventListener('click', (event) => {
      event.preventDefault();
      const filterValue = event.target.getAttribute('data-filter');
      showWorks(filterValue);
      setFilterLabel(filterValue);
    });
  });

  document.querySelector('#detailsModal .modal-footer').addEventListener('click', (event) => {
    if (event.target.tagName === 'BUTTON') {
      const filterValue = event.target.getAttribute('data-filter');
      const modalInstance = bootstrap.Modal.getInstance(detailsModal);
      modalInstance.hide();
      showWorks(filterValue);
      setFilterLabel(filterValue);
      document.getElementById('work').scrollIntoView({ behavior: 'smooth' });
    }
  });

  // trigger the imageModal
  document.querySelectorAll('#about .link-view-image-model').forEach((button) => {
    button.addEventListener('click', async (event) => {
      const clickedButton = event.target;
      const greatParentDiv = clickedButton.closest('.education-item');
      const title = greatParentDiv?.querySelector('.education-item-title')?.innerText;
      const imgPath = clickedButton.getAttribute('data-bs-imgPath');

      if (imgPath === null) {
        console.error("Image path is null: [clicked]");
        console.log(clickedButton);
        return;
      }

      const fullImgPath = `./content/images/${imgPath}`;
      const imgTagString = '<img src="" class="img-fluid" alt="Image preview">';
      const parser = new DOMParser();
      const doc = parser.parseFromString(imgTagString, 'text/html');
      const imgElement = doc.body.firstChild;

      imgElement.src = fullImgPath;
      imgElement.alt = `Image preview of ${title}`;

      const modalInstance = document.getElementById('imageModal');
      const modalTitle = modalInstance.querySelector('.modal-title');
      const modalBody = modalInstance.querySelector('.modal-body');

      modalTitle.textContent = title;
      modalBody.innerHTML = ''; // Clear previous content
      modalBody.appendChild(imgElement);
    });
  });

});
