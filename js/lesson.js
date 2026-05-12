const phoneInput = document.querySelector("#phone_input");
const phoneButton = document.querySelector("#phone_button");
const phoneResult = document.querySelector("#phone_result");

const regExp = /^\+996 [2579]\d{2} \d{2}-\d{2}-\d{2}$/;

phoneButton.onclick = () => {
    if (regExp.test(phoneInput.value)) {
    phoneResult.innerHTML = 'OK';
    phoneResult.style.color = 'green';
    } else { 
    phoneResult.innerHTML = 'ERROR';
    phoneResult.style.color = 'red';
    }
}


// TAB
const tabContentBlocks = document.querySelectorAll(".tab_content_block");
const tabParent = document.querySelector(".tab_content_items");
const tabButtons = document.querySelectorAll(".tab_content_item");

const hideTabBlocks = () => {
    tabContentBlocks.forEach((block) => {
        block.style.display = 'none';
    })
    tabButtons.forEach((tab) => {
        tab.classList.remove('tab_content_item_active');
    
    })
}

const showTabBlocks = (i = 0) => {
    tabContentBlocks[i].style.display = 'block';
    tabButtons[i].classList.add("tab_content_item_active");
}

tabParent.onclick = (event) => {
    if (event.target.classList.contains('tab_content_item')) {
        tabButtons.forEach((tab, tabIndex) => {
            if (tab === event.target) {
                hideTabBlocks();
                showTabBlocks(tabIndex);
            }
        })
    }
}

hideTabBlocks();
showTabBlocks();


const tabs = document.querySelectorAll(".tab_content_item");
const contents = document.querySelectorAll(".tab_content_block");

let currentTab = 0;

function hideTabs() {
    contents.forEach((item) => {
        item.style.display = "none";
    });

    tabs.forEach((item) => {
        item.classList.remove("tab_content_item_active");
    });
}

function showTab(index) {
    hideTabs();
    contents[index].style.display = "block";
    tabs[index].classList.add("tab_content_item_active");
}

showTab(currentTab);

setInterval(() => {
    currentTab++;
    if (currentTab >= tabs.length) {
        currentTab = 0;
    }
    showTab(currentTab);
}, 3000);


const usdInput = document.querySelector("#usd");
const somInput = document.querySelector("#som");
const eurInput = document.querySelector("#eur");


const converter = (element, target) => {
    element.oninput = () => {
        const xhr = new XMLHttpRequest();
        xhr.open("GET", "../data/converter.json");
        xhr.setRequestHeader("Content-type", "application/json");
        xhr.send();
        xhr.onload = () => {
            const data = JSON.parse(xhr.response);

            if (element.id === 'som') {
                usdInput.value = (element.value / data.usd).toFixed(2);
                eurInput.value = (element.value / data.eur).toFixed(2);

            }

            if (element.id === 'usd') {
                somInput.value = (element.value * data.usd).toFixed(2);
                eurInput.value = ((element.value * data.usd) / data.eur).toFixed(2);
            }

            if (element.id === 'eur') {
                somInput.value = (element.value * data.eur).toFixed(2);
                usdInput.value = ((element.value * data.eur) / data.usd).toFixed(2);
            }

            if (element.value === '') {
                somInput.value = '';
                usdInput.value = '';
                eurInput.value = '';
            }    
        }  
    }
}
converter(somInput);
converter(usdInput);
converter(eurInput);