const { createApp } = Vue;

createApp({
    data() {
        return {
            current: "home",
            progress: 0,
            typed: "",
            wordNumber: 0,
            deleting: false,
            year: new Date().getFullYear(),

            words: ["Computer Science student", "coder", "gamer", "future cybersecurity pro"],

            nav: [
                { id: "home", label: "Home" },
                { id: "about", label: "About" },
                { id: "education", label: "Education" },
                { id: "skills", label: "Skills" },
                { id: "hobbies", label: "Hobbies" },
                { id: "gallery", label: "Gallery" },
                { id: "contact", label: "Contact" }
            ],

            facts: [
                { label: "School", value: "Asia Pacific College" },
                { label: "Focus", value: "Cybersecurity and Forensics" },
                { label: "Based in", value: "Cavite City" }
            ],

            schools: [
                {
                    name: "Asia Pacific College",
                    level: "College",
                    program: "BS Computer Science, second year",
                    detail: "Specializing in Cybersecurity and Forensics",
                    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqwMJjLEwKKXIY0OuoKZN6F4z5b4v6DmSJXARi8yPjnw&s=10"
                },
                {
                    name: "Olivarez College",
                    level: "Senior High School",
                    program: "STEM strand",
                    detail: "Science, Technology, Engineering, and Mathematics",
                    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSH6t2mWMHDe_NDX1-5WB4DDUi3MdZns3cU37zBHhdkNA&s=10"
                }
            ],

            skills: [
                { name: "Python", icon: "devicon-python-plain colored" },
                { name: "HTML", icon: "devicon-html5-plain colored" },
                { name: "CSS", icon: "devicon-css3-plain colored" },
                { name: "JavaScript", icon: "devicon-javascript-plain colored" },
                { name: "Git", icon: "devicon-git-plain colored" }
            ],

            hobbies: [
                { icon: "💻", title: "Coding", text: "Building simple projects, solving problems and picking up new programming skills." },
                { icon: "🎮", title: "Gaming", text: "Mobile Legends, Valorant, League of Legends and Roblox. Gaming helps me relax after a busy day." },
                { icon: "🍳", title: "Food and rest", text: "Good food and a well-deserved break. One of my favorites is egg." }
            ],

            selected: 0,

            photos: [
                { src: "img/pic1.jpg", caption: "Lakad pa Rockwell" },
                { src: "img/pic2.jpg", caption: "Tulog sa Klase" },
                { src: "img/pic3.jpg", caption: "Cheerdance Qualifiers" },
                { src: "img/pic4.jpg", caption: "Cheerdance Finalists" },
                { src: "img/pic5.jpg", caption: "Pic daw sa logo eh" },
                { src: "img/pic6.jpg", caption: "WOW" },
                { src: "img/pic7.jpg", caption: "1st pic (walang pang photobooth)" },
                { src: "img/pic8.jpg", caption: "Mga walang magawa" },
                { src: "img/pic9.jpg", caption: "Tamang Kape sa Vito Cruz" },
                { src: "img/pic10.jpg", caption: "Photobooth"},
                { src: "img/pic11.jpg", caption: "Mga Timang" },
                { src: "img/pic12.jpg", caption: "Panggap Lang" }
        ],

            songs: [
                { title: "Did You Like Her In The Morning?", artist: "NIKI", id: "5SwdrJLtyFyC926bXw5PCz" },
                { title: "loml", artist: "Taylor Swift", id: "3YkNIrAvbKNrrwwEd7NVLl" },
                { title: "About You", artist: "The 1975", id: "3hEfpBHxgieRLz4t3kLNEg" },
                { title: "Fake Plastic Trees", artist: "Radiohead", id: "73CKjW3vsUXRpy3NnX4H7F" },
                { title: "Promise", artist: "Laufey", id: "08PdFBcXzpkn1cWNgmKqhn" },
                { title: "Chamber of Reflection", artist: "Mac DeMarco", id: "1Snko28yJOihcRVXs9dAo9" }
            ],

            socials: [
                { name: "GitHub", icon: "github", url: "https://github.com/jethanlee" },
                { name: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/john-ethan-lee-61a191378/" },
                { name: "Facebook", icon: "facebook", url: "https://www.facebook.com/johnethan.lee.3" },
                { name: "Instagram", icon: "instagram", url: "https://www.instagram.com/ethanoiccc_aciddd/" },
                { name: "Discord", icon: "discord", url: "https://discord.com/users/1426206255873130518" },
                { name: "Spotify", icon: "spotify", url: "https://open.spotify.com/user/312zmjldyo5nrltgvtorpimedhnq?si=eaa0911b9bc8422e" }
            ]
        };
    },

    mounted() {
        this.updatePage();
        window.addEventListener("scroll", this.updatePage);
        window.addEventListener("resize", this.updatePage);
        window.addEventListener("load", this.updatePage);

        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (reduceMotion) {
            this.typed = this.words[0];
            return;
        }

        this.typeNextLetter();
        this.$nextTick(this.setupScrollReveal);
    },

    methods: {
        updatePage() {
            this.findCurrentSection();
            this.updateProgress();
        },

        findCurrentSection() {
            const header = document.querySelector(".site-header");

            if (header.offsetHeight === 0) {
                return;
            }

            const lineY = header.offsetHeight + 60;
            let found = this.nav[0].id;

            for (const item of this.nav) {
                const section = document.getElementById(item.id);
                if (section && section.getBoundingClientRect().top <= lineY) {
                    found = item.id;
                }
            }

            const reachedBottom = window.scrollY > 0 &&
                window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 5;
            if (reachedBottom) {
                found = this.nav[this.nav.length - 1].id;
            }

            this.current = found;
        },

        updateProgress() {
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

            if (maxScroll > 0) {
                this.progress = Math.min(100, (window.scrollY / maxScroll) * 100);
            } else {
                this.progress = 0;
            }
        },

        typeNextLetter() {
            const word = this.words[this.wordNumber];

            if (this.deleting === false) {
                this.typed = word.slice(0, this.typed.length + 1);

                if (this.typed === word) {
                    this.deleting = true;
                    setTimeout(this.typeNextLetter, 1600);
                    return;
                }
            } else {
                this.typed = word.slice(0, this.typed.length - 1);

                if (this.typed === "") {
                    this.deleting = false;
                    this.wordNumber = (this.wordNumber + 1) % this.words.length;
                }
            }

            const speed = this.deleting ? 40 : 80;
            setTimeout(this.typeNextLetter, speed);
        },

        setupScrollReveal() {
            const items = document.querySelectorAll(
                ".block h2, .skills li, .hobbies li, .music, .block .row > div"
            );

            const watcher = new IntersectionObserver(entries => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        const item = entry.target;
                        watcher.unobserve(item);
                        item.classList.add("in");

                        setTimeout(() => {
                            item.classList.remove("reveal", "in");
                            item.style.transitionDelay = "";
                        }, 1200);
                    }
                }
            }, { threshold: 0.15 });

            items.forEach(item => {
                const position = Array.from(item.parentElement.children).indexOf(item);
                item.style.transitionDelay = position * 80 + "ms";
                item.classList.add("reveal");
                watcher.observe(item);
            });
        },

        openPhoto(index) {
            this.selected = index;
            const modal = document.getElementById("photoModal");
            bootstrap.Modal.getOrCreateInstance(modal).show();
        },

        showPhoto(step) {
            const total = this.photos.length;
            this.selected = (this.selected + step + total) % total;
        },

        closeMenu() {
            const menu = document.getElementById("menu");

            if (menu.classList.contains("show")) {
                bootstrap.Collapse.getOrCreateInstance(menu).hide();
            }
        }
    }
}).mount("#app");
