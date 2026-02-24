(() => {
    "use strict";
    document.addEventListener("DOMContentLoaded", (() => {
        const sections = document.querySelectorAll("section[id]");
        const menuLinks = document.querySelectorAll(".menu__link");
        menuLinks.forEach((link => {
            link.addEventListener("click", (e => {
                e.preventDefault();
                const targetId = link.getAttribute("href").substring(1);
                const targetSection = document.getElementById(targetId);
                if (targetSection) targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }));
        }));
        window.addEventListener("scroll", (() => {
            let currentSectionId = "";
            sections.forEach((section => {
                const sectionTop = section.offsetTop - 100;
                const sectionHeight = section.offsetHeight;
                if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) currentSectionId = section.getAttribute("id");
            }));
            menuLinks.forEach((link => {
                link.classList.remove("active");
                if (link.getAttribute("href") === `#${currentSectionId}`) link.classList.add("active");
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const header = document.querySelector(".header");
        function checkScroll() {
            if (window.scrollY > 50) header.classList.add("scrolled"); else header.classList.remove("scrolled");
        }
        checkScroll();
        window.addEventListener("scroll", checkScroll);
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const burgerMenu = document.querySelector(".burger-menu");
        const mobileNav = document.querySelector(".menu__wrapper");
        if (!burgerMenu || !mobileNav) {
            console.warn("⚠️ Не знайдено .burger-menu або .menu__wrapper у DOM");
            return;
        }
        const burgerImg = burgerMenu.querySelector("img");
        if (!burgerImg) {
            console.warn("⚠️ Не знайдено <img> всередині .burger-menu");
            return;
        }
        let isOpen = false;
        const toggleMenu = open => {
            isOpen = open;
            burgerMenu.classList.toggle("rotate", isOpen);
            burgerImg.src = isOpen ? "./img/svg/menu-close.svg" : "./img/svg/menu.svg";
            mobileNav.classList.toggle("open", isOpen);
        };
        burgerMenu.addEventListener("click", (() => {
            toggleMenu(!isOpen);
        }));
        mobileNav.addEventListener("click", (event => {
            if (event.target.closest(".menu__link") || event.target.closest(".see-mobile")) toggleMenu(false);
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const videoContainers = document.querySelectorAll(".reviews__video");
        videoContainers.forEach((videoContainer => {
            const video = videoContainer.querySelector(".reviews__video-element");
            const playButton = videoContainer.querySelector(".reviews__play-button");
            const preloader = videoContainer.querySelector(".reviews__preloader");
            playButton.addEventListener("click", (() => {
                preloader.style.display = "flex";
                playButton.style.display = "none";
                setTimeout((() => {
                    video.play();
                }), 1e3);
            }));
            video.addEventListener("playing", (() => {
                preloader.style.display = "none";
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const slider = document.querySelector(".reviews__slider-track");
        const slides = document.querySelectorAll(".reviews__slider-slide");
        const swipeBtn = document.querySelector(".reviews__swipe");
        const dots = document.querySelectorAll(".reviews__pagination .dot");
        if (!slider || slides.length === 0 || !swipeBtn || dots.length === 0) {
            console.warn("Why We slider: не знайдено один або кілька елементів (slider, slides, swipeBtn, dots). Скрипт не буде виконано.");
            return;
        }
        const getGap = () => window.innerWidth <= 1024;
        let slideWidth = slides[0].offsetWidth + getGap();
        let currentIndex = 0;
        const updatePagination = index => {
            const dotIndex = index % dots.length;
            dots.forEach((dot => dot.classList.remove("active")));
            if (dots[dotIndex]) dots[dotIndex].classList.add("active");
        };
        const getCurrentIndexFromScroll = () => {
            const index = Math.round(slider.scrollLeft / slideWidth);
            return index;
        };
        const scrollNext = () => {
            const maxScroll = slider.scrollWidth - slider.clientWidth;
            const atEnd = slider.scrollLeft + 1 >= maxScroll;
            if (atEnd) {
                slider.scrollTo({
                    left: 0,
                    behavior: "smooth"
                });
                currentIndex = 0;
            } else {
                slider.scrollBy({
                    left: slideWidth,
                    behavior: "smooth"
                });
                currentIndex++;
            }
            updatePagination(currentIndex);
        };
        swipeBtn.addEventListener("click", scrollNext);
        window.addEventListener("resize", (() => {
            slideWidth = slides[0].offsetWidth + getGap();
        }));
        slider.addEventListener("scroll", (() => {
            currentIndex = getCurrentIndexFromScroll();
            updatePagination(currentIndex);
        }));
        let isDragging = false;
        let startX = 0;
        let scrollStart = 0;
        let dragDiff = 0;
        slider.addEventListener("mousedown", (e => {
            isDragging = true;
            slider.classList.add("dragging");
            startX = e.pageX;
            scrollStart = slider.scrollLeft;
        }));
        slider.addEventListener("mousemove", (e => {
            if (!isDragging) return;
            e.preventDefault();
            const x = e.pageX;
            dragDiff = x - startX;
            slider.scrollLeft = scrollStart - dragDiff;
        }));
        const endDragging = () => {
            if (!isDragging) return;
            isDragging = false;
            slider.classList.remove("dragging");
            const threshold = slideWidth / 8;
            if (Math.abs(dragDiff) > threshold) currentIndex += dragDiff < 0 ? 1 : -1;
            currentIndex = Math.max(0, Math.min(currentIndex, slides.length - 1));
            slider.scrollTo({
                left: currentIndex * slideWidth,
                behavior: "smooth"
            });
            updatePagination(currentIndex);
            dragDiff = 0;
        };
        slider.addEventListener("mouseup", endDragging);
        slider.addEventListener("mouseleave", endDragging);
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const steps = document.querySelectorAll(".step");
        const nextButtons = document.querySelectorAll(".nextStep");
        const prevButtons = document.querySelectorAll(".prevStep");
        const sizeOptions = document.querySelectorAll(".step-1 .box-option");
        const colorOptions = document.querySelectorAll(".step-2 .box-option");
        const dropZone = document.getElementById("previewGrid");
        const fileInput = document.getElementById("fileInput");
        let currentStep = 0;
        let selectedSize = null;
        let uploadLimit = 4;
        let uploadedImages = [];
        function showStep(index) {
            steps.forEach(((step, i) => {
                step.classList.toggle("active", i === index);
                step.style.display = i === index ? "block" : "none";
            }));
            currentStep = index;
        }
        showStep(currentStep);
        nextButtons.forEach((btn => {
            btn.addEventListener("click", (() => {
                if (currentStep === 0) {
                    const selected = document.querySelector(".box-option.active");
                    if (!selected) {
                        alert("Будь ласка, оберіть розмір коробки.");
                        return;
                    }
                }
                if (currentStep === 1) {
                    const selected2 = document.querySelector(".box-option__color.active");
                    if (!selected2) {
                        alert("Будь ласка, оберіть колір коробки.");
                        return;
                    }
                }
                if (currentStep === 2) if (uploadedImages.length < uploadLimit) {
                    alert(`Завантажте всі необхідні фото (${uploadedImages.length}/${uploadLimit}).`);
                    return;
                }
                updateOrderSummary();
                if (currentStep === 3) addInfo();
                if (currentStep === 4) {
                    const inputs = document.querySelectorAll(".step.step-5 input");
                    let allFilled = true;
                    inputs.forEach((input => {
                        if (input.value.trim() === "") allFilled = false;
                    }));
                    if (!allFilled) {
                        alert("Будь ласка, заповніть усі поля перед переходом.");
                        return;
                    }
                    addInfo();
                }
                if (currentStep === 5) updateOrderSummary();
                if (currentStep < steps.length - 1) showStep(currentStep + 1);
            }));
        }));
        prevButtons.forEach((btn => {
            btn.addEventListener("click", (() => {
                if (currentStep > 0) showStep(currentStep - 1);
            }));
        }));
        sizeOptions.forEach((option => {
            option.addEventListener("click", (() => {
                sizeOptions.forEach((el => el.classList.remove("active")));
                option.classList.add("active");
                selectedSize = option.dataset.size;
                uploadLimit = selectedSize === "L" ? 16 : selectedSize === "M" ? 8 : 4;
                uploadedImages = [];
                renderPreviews();
                updateStep3();
            }));
        }));
        colorOptions.forEach((option => {
            option.addEventListener("click", (() => {
                colorOptions.forEach((el => el.classList.remove("active")));
                option.classList.add("active");
            }));
        }));
        function handleFiles(files) {
            if (!selectedSize) return;
            const filesArray = Array.from(files);
            const spaceLeft = uploadLimit - uploadedImages.length;
            if (uploadedImages.length >= uploadLimit) {
                alert(`Максимальна кількість фотографій для розміру ${selectedSize} — ${uploadLimit}. Будь ласка, виберіть менше.`);
                return;
            }
            const filesToAdd = filesArray.slice(0, spaceLeft);
            uploadedImages.push(...filesToAdd);
            renderPreviews();
            updateStep3();
        }
        function renderPreviews() {
            dropZone.innerHTML = "";
            uploadedImages.forEach(((file, index) => {
                const imgURL = URL.createObjectURL(file);
                const img = document.createElement("img");
                img.src = imgURL;
                img.classList.add("preview-image");
                const wrapper = document.createElement("div");
                wrapper.classList.add("preview-wrapper");
                const removeBtn = document.createElement("button");
                removeBtn.textContent = "✖";
                removeBtn.classList.add("remove-btn");
                removeBtn.addEventListener("click", (e => {
                    e.stopPropagation();
                    uploadedImages.splice(index, 1);
                    renderPreviews();
                    updateStep3();
                }));
                wrapper.appendChild(img);
                wrapper.appendChild(removeBtn);
                dropZone.appendChild(wrapper);
            }));
            updateStep3();
        }
        function updateStep3() {
            const step3Blocks = document.querySelectorAll(".step-3 .step__top");
            step3Blocks.forEach((block => {
                const size = block.dataset.size;
                const title = block.querySelector("h3");
                const span = title.querySelector("span");
                if (size === selectedSize) {
                    block.style.display = "flex";
                    const text = span.textContent;
                    const updated = text.replace(/\(\s*Розмір\s+\w+\s*-\s*\d+\/\d+\s*\)/, `(Розмір ${selectedSize} - ${uploadedImages.length}/${uploadLimit})`);
                    span.textContent = updated;
                } else block.style.display = "none";
            }));
        }
        dropZone.addEventListener("dragover", (e => {
            e.preventDefault();
            dropZone.classList.add("dragover");
        }));
        dropZone.addEventListener("dragleave", (() => {
            dropZone.classList.remove("dragover");
        }));
        dropZone.addEventListener("drop", (e => {
            e.preventDefault();
            dropZone.classList.remove("dragover");
            handleFiles(e.dataTransfer.files);
        }));
        dropZone.addEventListener("click", (() => {
            if (!selectedSize) {
                alert("Спочатку виберіть розмір (S, M або L) перед завантаженням фото.");
                return;
            }
            fileInput.click();
        }));
        fileInput.addEventListener("change", (e => {
            handleFiles(e.target.files);
            fileInput.value = "";
        }));
        const additionItems = document.querySelectorAll(".step-4 .addition__item");
        additionItems.forEach((item => {
            item.addEventListener("click", (() => {
                item.classList.toggle("active");
            }));
        }));
        function addInfo() {
            const firstName = document.querySelector(".firstName").value;
            const lastName = document.querySelector(".lastName").value;
            const phone = document.querySelector(".phone").value;
            const email = document.querySelector(".email").value;
            const city = document.querySelector(".city").value;
            const address = document.querySelector(".address").value;
            const recipientName = document.getElementById("recipientName");
            const deliveryAddress = document.getElementById("deliveryAddress");
            const recipientEmail = document.getElementById("recipientEmail");
            const recipientPhone = document.getElementById("recipientPhone");
            recipientName.textContent = `${firstName} ${lastName}`;
            deliveryAddress.textContent = `${city}, ${address}`;
            recipientEmail.textContent = email;
            recipientPhone.textContent = phone;
        }
        function updateOrderSummary() {
            const selectedSizeOption = document.querySelector(".box-option.active");
            const selectedColorOption = document.querySelector(".box-option__color.active");
            let sizeText = "";
            let priceText = "";
            let colorText = "Червоний";
            if (selectedSizeOption) {
                sizeText = selectedSizeOption.querySelector(".size").textContent;
                priceText = selectedSizeOption.querySelector(".price").textContent;
            }
            if (selectedColorOption) colorText = selectedColorOption.querySelector(".color").textContent;
            const orderSize = document.querySelector(".order-size");
            const orderPrice = document.querySelector(".order-price");
            const orderColor = document.querySelector(".order-color");
            if (orderSize) orderSize.textContent = sizeText;
            if (orderPrice) orderPrice.textContent = priceText;
            if (orderColor) orderColor.textContent = colorText;
            let totalPrice = 0;
            switch (sizeText) {
              case "Розмір S":
                totalPrice += 499;
                break;

              case "Розмір M":
                totalPrice += 899;
                break;

              case "Розмір L":
                totalPrice += 1499;
                break;
            }
            totalPrice += 0;
            const totalPriceElement = document.querySelector(".total-price");
            if (totalPriceElement) totalPriceElement.textContent = `${totalPrice}₴`;
            const additionItems = document.querySelectorAll(".addition__item");
            const additionSummaryWrapper = document.querySelector(".order-sumary-all");
            if (additionSummaryWrapper) {
                additionSummaryWrapper.innerHTML = "";
                additionItems.forEach((item => {
                    const isSelected = item.classList.contains("active");
                    const itemPrice = item.querySelector("span").textContent;
                    const itemName = item.textContent.replace(itemPrice, "").trim();
                    if (isSelected) {
                        const additionSummary = document.createElement("div");
                        additionSummary.classList.add("order-sumary", "addition");
                        additionSummary.innerHTML = `\n            <p>${itemName}</p>\n            <span class="count">${itemPrice}₴</span>\n          `;
                        additionSummaryWrapper.appendChild(additionSummary);
                        totalPrice += parseInt(itemPrice);
                    }
                }));
                if (totalPriceElement) totalPriceElement.textContent = `${totalPrice}₴`;
            }
        }
        updateStep3();
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const slider = document.querySelector(".memory__silder");
        const slides = document.querySelectorAll(".memory__slide");
        const swipeBtn = document.querySelector(".memory__swipe");
        const dots = document.querySelectorAll(".memory__pagination .dot");
        if (!slider || slides.length === 0 || !swipeBtn || dots.length === 0) {
            console.warn("Memory slider: не знайдено один або кілька елементів (slider, slides, swipeBtn, dots). Скрипт не буде виконано.");
            return;
        }
        const getGap = () => window.innerWidth <= 1024 ? 16 : 24;
        let slideWidth = slides[0].offsetWidth + getGap();
        let currentIndex = 0;
        const updatePagination = index => {
            const dotIndex = index % 3;
            dots.forEach((dot => dot.classList.remove("active")));
            if (dots[dotIndex]) dots[dotIndex].classList.add("active");
        };
        const getCurrentIndexFromScroll = () => {
            const index = Math.round(slider.scrollLeft / slideWidth);
            return index;
        };
        const scrollNext = () => {
            const maxScroll = slider.scrollWidth - slider.clientWidth;
            const atEnd = slider.scrollLeft + 1 >= maxScroll;
            if (atEnd) {
                slider.scrollTo({
                    left: 0,
                    behavior: "smooth"
                });
                currentIndex = 0;
            } else {
                slider.scrollBy({
                    left: slideWidth,
                    behavior: "smooth"
                });
                currentIndex++;
            }
            updatePagination(currentIndex);
        };
        swipeBtn.addEventListener("click", scrollNext);
        setInterval(scrollNext, 5e3);
        window.addEventListener("resize", (() => {
            slideWidth = slides[0].offsetWidth + getGap();
        }));
        slider.addEventListener("scroll", (() => {
            currentIndex = getCurrentIndexFromScroll();
            updatePagination(currentIndex);
        }));
        slides.forEach((slide => {
            const img = slide.querySelector("img");
            if (img) {
                img.style.cursor = "zoom-in";
                img.addEventListener("click", (() => {
                    if (slider.classList.contains("dragging")) return;
                    const modal = document.createElement("div");
                    modal.classList.add("image-modal");
                    const modalImg = document.createElement("img");
                    modalImg.src = img.src;
                    modal.appendChild(modalImg);
                    document.body.appendChild(modal);
                    modal.addEventListener("click", (() => {
                        modal.remove();
                    }));
                }));
            }
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const slider = document.querySelector(".why-we__slider");
        const slides = document.querySelectorAll(".why-we__slide");
        const swipeBtn = document.querySelector(".why-we__swipe");
        const dots = document.querySelectorAll(".why-we__pagination .dot");
        if (!slider || slides.length === 0 || !swipeBtn || dots.length === 0) {
            console.warn("Why We slider: не знайдено один або кілька елементів (slider, slides, swipeBtn, dots). Скрипт не буде виконано.");
            return;
        }
        const getGap = () => window.innerWidth <= 1024 ? 16 : 24;
        let slideWidth = slides[0].offsetWidth + getGap();
        let currentIndex = 0;
        const updatePagination = index => {
            const dotIndex = index % dots.length;
            dots.forEach((dot => dot.classList.remove("active")));
            if (dots[dotIndex]) dots[dotIndex].classList.add("active");
        };
        const getCurrentIndexFromScroll = () => {
            const index = Math.round(slider.scrollLeft / slideWidth);
            return index;
        };
        const scrollNext = () => {
            const maxScroll = slider.scrollWidth - slider.clientWidth;
            const atEnd = slider.scrollLeft + 1 >= maxScroll;
            if (atEnd) {
                slider.scrollTo({
                    left: 0,
                    behavior: "smooth"
                });
                currentIndex = 0;
            } else {
                slider.scrollBy({
                    left: slideWidth,
                    behavior: "smooth"
                });
                currentIndex++;
            }
            updatePagination(currentIndex);
        };
        swipeBtn.addEventListener("click", scrollNext);
        window.addEventListener("resize", (() => {
            slideWidth = slides[0].offsetWidth + getGap();
        }));
        slider.addEventListener("scroll", (() => {
            currentIndex = getCurrentIndexFromScroll();
            updatePagination(currentIndex);
        }));
        let isDown = false;
        let startX;
        let scrollLeft;
        slider.addEventListener("mousedown", (e => {
            isDown = true;
            slider.classList.add("dragging");
            startX = e.pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        }));
        slider.addEventListener("mouseleave", (() => {
            isDown = false;
            slider.classList.remove("dragging");
        }));
        slider.addEventListener("mouseup", (() => {
            isDown = false;
            slider.classList.remove("dragging");
        }));
        slider.addEventListener("mousemove", (e => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - slider.offsetLeft;
            const walk = (x - startX) * 1.5;
            slider.scrollLeft = scrollLeft - walk;
        }));
    }));
    window["FLS"] = true;
})();