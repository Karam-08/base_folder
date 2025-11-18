(function(){
    const STORAGE_KEY = 'sass-is-life'
    const body = document.body;
    const toggle = document.getElementById('themeToggle')

    if(!toggle) return

    function applyTheme(theme){
        body.classList.remove('theme-default', 'theme-dark')
        body.classList.add(theme === 'dark' ? 'theme-dark' : 'theme-default')
        toggle.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false')
        const label = toggle.querySelector('.theme-toggle__label')
        if(label){
            label.textContent = theme === 'dark' ? 'Dark' : 'Light'
        }
    }

    function getPreferredTheme(){
        const stored = window.localStorage.getItem(STORAGE_KEY)
        if(stored === 'light' || stored === 'dark') return stored;
        return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark').matches ? 'dark' : 'light';
    }

    const initialTheme = getPreferredTheme()
    applyTheme(initialTheme)

    toggle.addEventListener('click', () => {
        const nextTheme = body.classList.contains('theme-dark') ? 'light' : 'dark'
        applyTheme(nextTheme)
        window.localStorage.setItem(STORAGE_KEY, nextTheme)
    })
})();