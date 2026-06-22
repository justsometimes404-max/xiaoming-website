// 浮动装饰效果
document.addEventListener('DOMContentLoaded', function() {
    // 创建浮动装饰元素
    function createFloatingShapes() {
        const shapes = ['circle', 'square', 'triangle'];
        const colors = ['#FF9800', '#FFC107', '#4CAF50', '#03A9F4'];

        for (let i = 0; i < 8; i++) {
            const shape = document.createElement('div');
            const shapeType = shapes[Math.floor(Math.random() * shapes.length)];
            const color = colors[Math.floor(Math.random() * colors.length)];

            shape.className = 'floating-shape';
            shape.style.cssText = `
                position: fixed;
                width: ${Math.random() * 60 + 20}px;
                height: ${Math.random() * 60 + 20}px;
                background: ${color};
                opacity: ${Math.random() * 0.1 + 0.05};
                pointer-events: none;
                z-index: 0;
                animation: float ${Math.random() * 10 + 10}s ease-in-out infinite;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
            `;

            if (shapeType === 'circle') {
                shape.style.borderRadius = '50%';
            } else if (shapeType === 'triangle') {
                shape.style.width = '0';
                shape.style.height = '0';
                shape.style.borderLeft = `${Math.random() * 30 + 15}px solid transparent`;
                shape.style.borderRight = `${Math.random() * 30 + 15}px solid transparent`;
                shape.style.borderBottom = `${Math.random() * 30 + 15}px solid ${color}`;
                shape.style.background = 'transparent';
            }

            document.body.appendChild(shape);
        }
    }

    // 为标题添加打字机效果
    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.textContent = '';

        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }

        type();
    }

    // 为彩虹边框添加动画
    function animateRainbowBorders() {
        const rainbowElements = document.querySelectorAll('.rainbow-border');

        rainbowElements.forEach(element => {
            element.style.animation = 'rainbow-shift 3s linear infinite';
        });
    }

    // 初始化装饰效果
    createFloatingShapes();
    animateRainbowBorders();

    // 为所有标题添加装饰效果
    const titles = document.querySelectorAll('h2, h3');
    titles.forEach(title => {
        if (title.classList.contains('title-decoration')) {
            title.style.position = 'relative';
            title.style.display = 'inline-block';
        }
    });
});