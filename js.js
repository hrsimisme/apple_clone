

// -----------------------
// 해상도에 따른 메뉴 위치 변경
// -----------------------


const headerList = document.querySelector('.header-list');
const pcSlot = document.querySelector('.pc-header-in');
const mbSlot = document.querySelector('.mb-header-in');

function moveMenu() {
    const viewWidth = window.innerWidth;

    if (viewWidth >= 734) {
        pcSlot.appendChild(headerList);
    } else {
        mbSlot.appendChild(headerList);
    }
}

// 초기 실행
moveMenu();

// 브라우저 크기 변경될 때마다 실행
window.addEventListener('resize', moveMenu);



// -----------------------
// pc 메뉴 호버
// -----------------------


$(function() {
    const $sbmBG = $('.menu-bg-blur');
    const $header = $('header');
    
    // 900px 이상인지를 판단하는 매칭 객체
    const isPC = window.matchMedia('(min-width: 899px)');

    $('.header-list > li').on('mouseenter', function() {
        // PC 모드가 아닐 때는 함수 종료
        if (!isPC.matches) return;

        const $submenu = $(this).find('.header-submenu');
        if ($submenu.length > 0) {
            $('.header-submenu').not($submenu).hide();
            $submenu.stop().show();
            $sbmBG.addClass('active');
            $header.addClass('active');
        } else {
            closeAll();
        }
    });

    function closeAll() {
        if (!isPC.matches) return;
        $('.header-submenu').stop().fadeOut(200);
        $sbmBG.removeClass('active');
        $header.removeClass('active');
    }
    $header.on('mouseleave', closeAll);
});




// ---------------------------
// 햄버거버튼 클릭 시 메뉴 열기
// ---------------------------

$(function(){
    const hamBtn = $('.ham-btn');
    const mbMenu = $('.mb-header-in .header-list');

    $(hamBtn).click(function(){
        $(mbMenu).stop().fadeToggle(300);
        $(hamBtn).toggleClass('active');
    })
})




// ---------------------------
// 모바일 메뉴
// ---------------------------

$(function(){
    const isMB = window.matchMedia('(max-width: 734px)');
    const backBtn = $('.back-btn');


// 모바일 메뉴 클릭 시 서브메뉴 열기

    $('.header-list > li').click(function(){
        $(this).find('.header-submenu').addClass('active')
        $(backBtn).addClass('active');
    })

// 모바일 메뉴 back button

    $('.back-btn').click(function(){
        $('.mb-header-in .header-submenu').removeClass('active');
        $(backBtn).removeClass('active');
    })

})





$(function() {
    // 1. .menu 클릭 시 서브메뉴 등장
    $('.menu > a').on('click', function(e) {
        e.preventDefault(); // 링크 이동 방지
        const $submenu = $(this).siblings('.submenu');
        
        if ($submenu.length > 0) {
            $submenu.addClass('active');
            // 메뉴가 길어질 경우 상단으로 스크롤 고정
            $('.header-list').scrollTop(0);
        }
    });

    // 2. 뒤로가기 버튼 클릭 시 서브메뉴 퇴장
    $('.back-button').on('click', function(e) {
        e.preventDefault();
        e.stopPropagation(); // 부모 .menu로 이벤트 전파 방지
        
        $(this).closest('.submenu').removeClass('active');
    });
});




// -----------------------
// apple TV 무한 이미지 슬라이드
// -----------------------


const slide = document.querySelector('.appleTV-slide');
const items = document.querySelectorAll('.appleTV-slide-cont');
const wrapper = document.querySelector('.appleTV-cont');
const dots = document.querySelectorAll('.appleTV-indicator .dot');
const realSlideCount = dots.length;
let autoSlide = setInterval(nextSlide, 5000);
let isPlaying = true;

let index = 1;

// 첫/마지막 복제
const firstClone = items[0].cloneNode(true);
const lastClone = items[items.length - 1].cloneNode(true);

slide.appendChild(firstClone);
slide.insertBefore(lastClone, slide.firstChild);


// 🔥 가운데 정렬 이동 함수
function moveSlide() {
    const slides = document.querySelectorAll('.appleTV-slide-cont');
    const slideWidth = slides[0].offsetWidth;
    const wrapperWidth = wrapper.offsetWidth;

    const moveX = slideWidth * index - (wrapperWidth / 2 - slideWidth / 2);

    slide.style.transform = `translateX(-${moveX}px)`;
}

// 시작 위치
moveSlide();
updateActive();


// 다음 슬라이드
function nextSlide() {
    index++;
    slide.style.transition = "transform 1s cubic-bezier(0.65, 0, 0.35, 1)";
    moveSlide();
    updateActive();
    updateIndicator();
}


// 끝 도달 감지
slide.addEventListener('transitionend', () => {
    const allSlides = document.querySelectorAll('.appleTV-slide-cont');

    if (index === allSlides.length - 1) {
        slide.style.transition = "none";
        index = 1;
        moveSlide();
    }

    updateActive();
    updateIndicator();
});

autoSlide;


// active 처리
function updateActive() {
    const allSlides = document.querySelectorAll('.appleTV-slide-cont');

    allSlides.forEach(el => el.classList.remove('active'));

    allSlides[index].classList.add('active');
}




// -----------------------
// 인디케이터
// -----------------------

function updateIndicator() {
    dots.forEach(dot => dot.classList.remove('active'));

    let realIndex = index - 1;

    // clone 보정
    if (index === 0) {
        realIndex = realSlideCount - 1;
    } else if (index === realSlideCount + 1) {
        realIndex = 0;
    }

    dots[realIndex].classList.add('active');
}

dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
        index = i + 1;
        slide.style.transition = "transform 0.7s cubic-bezier(0.65, 0, 0.35, 1)";
        moveSlide();
        updateActive();
        updateIndicator();
    });
});





// -----------------------
// 이미지 슬라이드 재생 버튼
// -----------------------


const slideBtn = $('.appleTV-indicator-btn button');

slideBtn.click(function () {

    if (isPlaying) {
        clearInterval(autoSlide);  // 멈춤
        $(this).removeClass('xi-pause').addClass('xi-play');
        isPlaying = false;
    } else {
        autoSlide = setInterval(nextSlide, 3000); // 다시 시작
        $(this).removeClass('xi-play').addClass('xi-pause');
        isPlaying = true;
    }

});



// -------------------------
// footer 영역 모바일 아코디언
// -------------------------
