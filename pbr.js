/* OPEN MODAL */
document.querySelectorAll(".team_view_btn").forEach(button => {

    button.addEventListener("click", function(){

        let modalId = this.getAttribute("data-modal");

        let modal = document.getElementById(modalId);

        if(modal){
            modal.style.display = "flex";
        }

    });

});


/* CLOSE MODAL */
document.querySelectorAll(".team_close").forEach(closeBtn => {

    closeBtn.addEventListener("click", function(){

        this.closest(".team_modal").style.display = "none";

    });

});


/* CLOSE ON OUTSIDE CLICK */
window.addEventListener("click", function(e){

    document.querySelectorAll(".team_modal").forEach(modal => {

        if(e.target === modal){

            modal.style.display = "none";

        }

    });

});


// =================== Map start ===================

const districts = document.querySelectorAll('.district');
const districtKeys = document.querySelectorAll('.district-key');
const tooltip = document.getElementById('tooltip');
const tooltipOffset = 12;
// const districtPageUrl = 'https://www.odishabiodiversityboard.in/demo2/';
const districtPageUrl = 'angul.html';

function clearSelectedDistricts() {
  districts.forEach((district) => district.classList.remove('selected'));
  districtKeys.forEach((key) => key.classList.remove('is-active'));
}

function getDistrictByName(name) {
  const normalizedName = name.trim().toLowerCase();

  return Array.from(districts).find((district) => {
    const districtName = district.dataset.name.toLowerCase();
    const districtId = district.id.toLowerCase();

    return districtName === normalizedName || districtId === normalizedName;
  });
}

function moveTooltip(event) {
  tooltip.style.left = `${event.pageX + tooltipOffset}px`;
  tooltip.style.top = `${event.pageY + tooltipOffset}px`;
}

function openDistrictPage(name) {
//   const url = `${districtPageUrl}?district=${encodeURIComponent(name)}`;
// const url = `${districtPageUrl}angul`;
const url = `${districtPageUrl}`;
  window.open(url, '_blank', 'noopener');
}

function setActiveDistrictKey(name) {
  const normalizedName = name.trim().toLowerCase();

  districtKeys.forEach((key) => {
    const keyName = key.dataset.district.toLowerCase();
    key.classList.toggle('is-active', keyName === normalizedName);
  });
}

function highlightDistrict(name) {

  const district = getDistrictByName(name);

  if (!district) {
    return false;
  }

  clearSelectedDistricts();
  district.classList.add('selected');
  setActiveDistrictKey(district.id);
  return true;
}

function selectAndOpenDistrict(name) {
  highlightDistrict(name);
  openDistrictPage(name);
}

districts.forEach((district) => {
  district.addEventListener('click', () => {
    const districtName = district.dataset.name;

    selectAndOpenDistrict(districtName);
  });

  district.addEventListener('mouseover', (event) => {
    tooltip.textContent = district.dataset.name;
    tooltip.style.display = 'block';
    moveTooltip(event);
  });

  district.addEventListener('mousemove', moveTooltip);

  district.addEventListener('mouseleave', () => {
    tooltip.style.display = 'none';
    clearSelectedDistricts();
  });
});

districtKeys.forEach((key) => {
  key.addEventListener('click', () => {
    selectAndOpenDistrict(key.dataset.district);
  });

  key.addEventListener('mouseover', () => {
    highlightDistrict(key.dataset.district);
  });

  key.addEventListener('focus', () => {
    highlightDistrict(key.dataset.district);
  });

  key.addEventListener('mouseleave', () => {
    tooltip.style.display = 'none';
    clearSelectedDistricts();
  });

  key.addEventListener('blur', clearSelectedDistricts);
});

window.highlightDistrict = highlightDistrict;
window.openDistrictPage = openDistrictPage;


// ==================== Map End =====================
