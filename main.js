// Глобальный экземпляр игры
let game;

// Инициализация игры
function initGame() {
    game = new Game2048();
    game.init();
}

// === ОБРАБОТКА КЛАВИАТУРЫ ===
document.addEventListener('keydown', (e) => {
    if (!game) return;
    
    // Предотвращаем скролл страницы
    if (e.key.startsWith('Arrow')) {
        e.preventDefault();
    }
    
    switch(e.key) {
        case 'ArrowLeft':
            game.move('left');
            break;
        case 'ArrowRight':
            game.move('right');
            break;
        case 'ArrowUp':
            game.move('up');
            break;
        case 'ArrowDown':
            game.move('down');
            break;
    }
});

// === ОБРАБОТКА МЫШИ ===
let isMouseDown = false;
let mouseStartX = 0;
let mouseStartY = 0;
let mouseStartTime = 0;

// Функция для определения направления движения мыши
function getMouseDirection(startX, startY, endX, endY) {
    const dx = endX - startX;
    const dy = endY - startY;
    const minDistance = 30; // Минимальное расстояние для срабатывания
    
    if (Math.abs(dx) < minDistance && Math.abs(dy) < minDistance) {
        return null; // Слишком маленькое движение
    }
    
    if (Math.abs(dx) > Math.abs(dy)) {
        // Горизонтальное движение
        return dx > 0 ? 'right' : 'left';
    } else {
        // Вертикальное движение
        return dy > 0 ? 'down' : 'up';
    }
}

// Обработка нажатия кнопки мыши
document.addEventListener('mousedown', (e) => {
    // Не реагируем на правую кнопку мыши
    if (e.button !== 0) return;
    
    isMouseDown = true;
    mouseStartX = e.clientX;
    mouseStartY = e.clientY;
    mouseStartTime = Date.now();
    
    // Меняем курсор
    document.body.style.cursor = 'grabbing';
    
    // Предотвращаем выделение текста
    e.preventDefault();
});

// Обработка движения мыши с зажатой кнопкой
document.addEventListener('mousemove', (e) => {
    if (!isMouseDown || !game) return;
    
    // Можно добавить визуальную индикацию направления
    const dx = e.clientX - mouseStartX;
    const dy = e.clientY - mouseStartY;
    
    // Показываем направление (опционально)
    if (Math.abs(dx) > 20 || Math.abs(dy) > 20) {
        if (Math.abs(dx) > Math.abs(dy)) {
            document.body.style.cursor = dx > 0 ? 'e-resize' : 'w-resize';
        } else {
            document.body.style.cursor = dy > 0 ? 's-resize' : 'n-resize';
        }
    }
});

// Обработка отпускания кнопки мыши
document.addEventListener('mouseup', (e) => {
    if (!isMouseDown || !game) {
        document.body.style.cursor = 'default';
        return;
    }
    
    const mouseEndX = e.clientX;
    const mouseEndY = e.clientY;
    const mouseEndTime = Date.now();
    
    // Сбрасываем состояние мыши
    isMouseDown = false;
    document.body.style.cursor = 'default';
    
    // Проверяем, что движение было достаточно быстрым (не больше 500мс)
    // и достаточно длинным
    const duration = mouseEndTime - mouseStartTime;
    if (duration > 500) return; // Слишком медленно
    
    const direction = getMouseDirection(mouseStartX, mouseStartY, mouseEndX, mouseEndY);
    
    if (direction) {
        game.move(direction);
    }
});

// Отмена при выходе мыши за пределы окна
document.addEventListener('mouseleave', () => {
    if (isMouseDown) {
        isMouseDown = false;
        document.body.style.cursor = 'default';
    }
});

// Отмена при нажатии правой кнопки
document.addEventListener('contextmenu', (e) => {
    if (isMouseDown) {
        isMouseDown = false;
        document.body.style.cursor = 'default';
    }
});

// ❌ ФУНКЦИЯ createControlButtons УДАЛЕНА ❌

// === ОБРАБОТКА СВАЙПОВ ДЛЯ МОБИЛЬНЫХ ===
let touchStartX = 0;
let touchStartY = 0;
let touchStartTime = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
    touchStartTime = Date.now();
});

document.addEventListener('touchend', (e) => {
    if (!game) return;
    
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    const touchEndTime = Date.now();
    
    const dx = touchEndX - touchStartX;
    const dy = touchEndY - touchStartY;
    const duration = touchEndTime - touchStartTime;
    
    // Минимальное расстояние для свайпа
    const minSwipeDistance = 30;
    // Максимальное время для свайпа
    const maxSwipeDuration = 500;
    
    if (duration > maxSwipeDuration) return; // Слишком медленно
    
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > minSwipeDistance) {
        if (dx > 0) {
            game.move('right');
        } else {
            game.move('left');
        }
    } else if (Math.abs(dy) > minSwipeDistance) {
        if (dy > 0) {
            game.move('down');
        } else {
            game.move('up');
        }
    }
});

// Запуск игры при загрузке страницы
window.onload = () => {
    initGame();
    // ❌ createControlButtons() УДАЛЕН - кнопки не создаются ❌
};

// Функция перезапуска для кнопки
window.restartGame = function() {
    game.init();
};