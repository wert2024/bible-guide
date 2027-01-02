
// Библейские персонажи
const element_open_menu = document.getElementById('element_open_menu');
const aside_Menu = document.getElementById('aside_Menu');


element_open_menu.addEventListener('click', function(event) {
    event.preventDefault(); // Отменяем стандартный переход по ссылке
    console.log('Нажали на Библейские персонажи');
     aside_Menu_2.hidden = true;  // Закрываем aside_Menu
    aside_Menu.hidden = !aside_Menu.hidden; // Показываем или скрываем список в aside
});


//-------------------------------------------



// Плавная прокрутка наверх без рывка в конце
function smoothScrollToTop() {
    const c = document.documentElement.scrollTop || document.body.scrollTop;
    if (c > 0) {
        window.requestAnimationFrame(smoothScrollToTop);
        const step = Math.max(c / 30, 1.5); // Не даёт шагу стать меньше 1.5px в самом конце
        window.scrollTo(0, Math.max(c - step, 0));
    }
}



// Пророки Библии 
const element_open_menu_2 = document.getElementById('element_open_menu_2');
const aside_Menu_2 = document.getElementById('aside_Menu_2');

element_open_menu_2.addEventListener('click', function(event) {
    event.preventDefault(); // Отменяем стандартный переход по ссылке
    console.log('Нажали на Пророки Библии');
    aside_Menu.hidden = true;  // Закрываем aside_Menu
    aside_Menu_2.hidden = !aside_Menu_2.hidden;

    // Запускаем плавную прокрутку, если меню пророков открылось
    if (!aside_Menu_2.hidden) {
        smoothScrollToTop();
    }
});
