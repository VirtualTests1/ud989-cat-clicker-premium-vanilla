
/* ======= Model ======= */

var model = {
    currentCatIndex: 0,
    cats: [
        {
            clickCount: 0,
            name: 'Tabby',
            imgSrc: 'img/434164568_fea0ad4013_z.jpg',
            imgAttribution: 'https://www.flickr.com/photos/bigtallguy/434164568',
            description: 'Tabby是一只活泼可爱的虎斑猫，喜欢追逐蝴蝶和晒太阳。她有着独特的条纹图案，是摄影师的最爱。Tabby性格温顺，喜欢与人互动，是完美的家庭宠物。',
            personality: '活泼、友好、好奇'
        },
        {
            clickCount: 0,
            name: 'Tiger',
            imgSrc: 'img/4154543904_6e2428c421_z.jpg',
            imgAttribution: 'https://www.flickr.com/photos/xshamx/4154543904',
            description: 'Tiger拥有威风凛凛的外表，就像一只小老虎。虽然看起来很威严，但实际上他是一只非常温柔的猫咪，喜欢被抚摸和拥抱。他的眼神中总是透露出智慧和好奇。',
            personality: '威严、温柔、智慧'
        },
        {
            clickCount: 0,
            name: 'Scaredy',
            imgSrc: 'img/22252709_010df3379e_z.jpg',
            imgAttribution: 'https://www.flickr.com/photos/kpjas/22252709',
            description: 'Scaredy是一只胆小但可爱的小猫，总是用那双大眼睛警惕地观察周围的一切。虽然一开始会有些害羞，但一旦建立信任，他会成为你最忠诚的伙伴。他喜欢躲在舒适的角落里观察世界。',
            personality: '害羞、警惕、忠诚'
        },
        {
            clickCount: 0,
            name: 'Shadow',
            imgSrc: 'img/1413379559_412a540d29_z.jpg',
            imgAttribution: 'https://www.flickr.com/photos/malfet/1413379559',
            description: 'Shadow就像他的名字一样，神秘而优雅。他喜欢在阴影中漫步，观察周围的一切。Shadow是一只独立的猫咪，有着自己独特的个性和习惯。他的黑色皮毛在阳光下闪烁着神秘的光泽。',
            personality: '神秘、优雅、独立'
        },
        {
            clickCount: 0,
            name: 'Sleepy',
            imgSrc: 'img/9648464288_2516b35537_z.jpg',
            imgAttribution: 'https://www.flickr.com/photos/onesharp/9648464288',
            description: 'Sleepy是一只永远睡不够的小懒猫，最喜欢的事情就是在阳光下打盹。他那慵懒的姿态和安详的表情总能让人感到放松。虽然看起来很懒散，但当有美食出现时，他会立刻精神起来。',
            personality: '慵懒、安详、可爱'
        }
    ]
};


/* ======= Octopus ======= */

var octopus = {

    init: function() {
        model.currentCatIndex = 0;
        categoryView.init();
        galleryView.init();
        descriptionView.init();
        indicatorsView.init();
        navButtonsView.init();
    },

    getCurrentCatIndex: function() {
        return model.currentCatIndex;
    },

    getCats: function() {
        return model.cats;
    },

    getCat: function(index) {
        return model.cats[index];
    },

    setCurrentCat: function(index) {
        if (index >= 0 && index < model.cats.length) {
            model.currentCatIndex = index;
            this.renderAllViews();
        }
    },

    nextCat: function() {
        var nextIndex = (model.currentCatIndex + 1) % model.cats.length;
        this.setCurrentCat(nextIndex);
    },

    prevCat: function() {
        var prevIndex = (model.currentCatIndex - 1 + model.cats.length) % model.cats.length;
        this.setCurrentCat(prevIndex);
    },

    incrementCounter: function(index) {
        model.cats[index].clickCount++;
        descriptionView.render();
    },

    renderAllViews: function() {
        categoryView.render();
        galleryView.render();
        descriptionView.render();
        indicatorsView.render();
        navButtonsView.render();
    }
};


/* ======= Views ======= */

var categoryView = {
    init: function() {
        this.container = document.getElementById('category-buttons');
        this.render();
    },

    render: function() {
        var cats = octopus.getCats();
        var currentIndex = octopus.getCurrentCatIndex();
        
        this.container.innerHTML = '';
        
        cats.forEach(function(cat, index) {
            var btn = document.createElement('button');
            btn.className = 'category-btn' + (index === currentIndex ? ' active' : '');
            btn.textContent = cat.name;
            
            btn.addEventListener('click', function() {
                octopus.setCurrentCat(index);
            });
            
            this.container.appendChild(btn);
        }.bind(this));
    }
};


var galleryView = {
    init: function() {
        this.container = document.getElementById('image-stack');
        this.galleryContainer = document.getElementById('gallery-container');
        this.isAnimating = false;
        this.lastWheelTime = 0;
        this.imageElements = [];
        
        this.createElements();
        this.render();
        this.bindEvents();
    },

    createElements: function() {
        var cats = octopus.getCats();
        var self = this;
        
        this.container.innerHTML = '';
        this.imageElements = [];
        
        cats.forEach(function(cat, index) {
            var imageDiv = document.createElement('div');
            imageDiv.className = 'cat-image';
            imageDiv.dataset.index = index;
            
            var img = document.createElement('img');
            img.src = cat.imgSrc;
            img.alt = cat.name;
            
            var overlay = document.createElement('div');
            overlay.className = 'cat-name-overlay';
            overlay.textContent = cat.name;
            
            imageDiv.appendChild(img);
            imageDiv.appendChild(overlay);
            
            imageDiv.addEventListener('click', function(e) {
                var clickedIndex = parseInt(this.dataset.index);
                var currentIndex = octopus.getCurrentCatIndex();
                
                if (clickedIndex === currentIndex) {
                    octopus.incrementCounter(clickedIndex);
                } else {
                    octopus.setCurrentCat(clickedIndex);
                }
            });
            
            self.container.appendChild(imageDiv);
            self.imageElements.push(imageDiv);
        });
    },

    bindEvents: function() {
        var self = this;
        
        this.galleryContainer.addEventListener('wheel', function(e) {
            e.preventDefault();
            
            var now = Date.now();
            if (now - self.lastWheelTime < 500) return;
            self.lastWheelTime = now;
            
            if (e.deltaY > 0 || e.deltaX > 0) {
                octopus.nextCat();
            } else {
                octopus.prevCat();
            }
        }, { passive: false });
        
        this.galleryContainer.addEventListener('touchstart', function(e) {
            self.touchStartX = e.touches[0].clientX;
        }, { passive: true });
        
        this.galleryContainer.addEventListener('touchend', function(e) {
            if (self.touchStartX === undefined) return;
            
            var touchEndX = e.changedTouches[0].clientX;
            var diff = self.touchStartX - touchEndX;
            
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    octopus.nextCat();
                } else {
                    octopus.prevCat();
                }
            }
            
            self.touchStartX = undefined;
        }, { passive: true });
    },

    getImagePosition: function(index, currentIndex, totalCount) {
        var diff = index - currentIndex;
        
        if (diff === 0) return 'main';
        
        var normalizedDiff;
        
        if (diff > 0) {
            normalizedDiff = diff <= totalCount / 2 ? diff : diff - totalCount;
        } else {
            normalizedDiff = diff >= -totalCount / 2 ? diff : diff + totalCount;
        }
        
        if (normalizedDiff === -1) return 'left';
        if (normalizedDiff === 1) return 'right';
        if (normalizedDiff === -2) return 'left-far';
        if (normalizedDiff === 2) return 'right-far';
        if (normalizedDiff === -3) return 'hidden';
        if (normalizedDiff === 3) return 'hidden';
        
        return 'hidden';
    },

    render: function() {
        var cats = octopus.getCats();
        var currentIndex = octopus.getCurrentCatIndex();
        var self = this;
        
        this.imageElements.forEach(function(element, index) {
            var position = self.getImagePosition(index, currentIndex, cats.length);
            element.className = 'cat-image ' + position;
        });
    }
};


var descriptionView = {
    init: function() {
        this.container = document.getElementById('cat-description');
        this.render();
    },

    render: function() {
        var cat = octopus.getCat(octopus.getCurrentCatIndex());
        
        this.container.innerHTML = '';
        
        var title = document.createElement('h3');
        title.textContent = cat.name + ' - ' + cat.personality;
        
        var desc = document.createElement('p');
        desc.textContent = cat.description;
        
        var counter = document.createElement('div');
        counter.className = 'click-counter';
        counter.textContent = '❤️ 已点击 ' + cat.clickCount + ' 次';
        
        this.container.appendChild(title);
        this.container.appendChild(desc);
        this.container.appendChild(counter);
    }
};


var indicatorsView = {
    init: function() {
        this.container = document.getElementById('indicators');
        this.render();
    },

    render: function() {
        var cats = octopus.getCats();
        var currentIndex = octopus.getCurrentCatIndex();
        
        this.container.innerHTML = '';
        
        cats.forEach(function(cat, index) {
            var indicator = document.createElement('div');
            indicator.className = 'indicator' + (index === currentIndex ? ' active' : '');
            indicator.title = cat.name;
            
            indicator.addEventListener('click', function() {
                octopus.setCurrentCat(index);
            });
            
            this.container.appendChild(indicator);
        }.bind(this));
    }
};


var navButtonsView = {
    init: function() {
        this.prevBtn = document.getElementById('prev-btn');
        this.nextBtn = document.getElementById('next-btn');
        this.bindEvents();
        this.render();
    },

    bindEvents: function() {
        var self = this;
        
        this.prevBtn.addEventListener('click', function() {
            octopus.prevCat();
        });
        
        this.nextBtn.addEventListener('click', function() {
            octopus.nextCat();
        });
        
        document.addEventListener('keydown', function(e) {
            if (e.key === 'ArrowLeft') {
                octopus.prevCat();
            } else if (e.key === 'ArrowRight') {
                octopus.nextCat();
            }
        });
    },

    render: function() {
        var cats = octopus.getCats();
        var currentIndex = octopus.getCurrentCatIndex();
        
        this.prevBtn.disabled = false;
        this.nextBtn.disabled = false;
    }
};


octopus.init();
