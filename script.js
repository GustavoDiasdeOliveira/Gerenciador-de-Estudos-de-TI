// Estrutura de dados dos módulos de estudo
const studyModules = [
  {
    id: "html",
    name: "HTML",
    icon: "📝",
    week: "Semana 1 - Estrutura básica da web",
    tasks: [
      "Estrutura básica do HTML",
      "Tags semânticas (header, main, footer, section, article)",
      "Listas (ul, ol, li)",
      "Links e âncoras",
      "Imagens e atributos alt",
      "Formulários básicos",
      "Inputs (text, email, password, number)",
      "Prática: criar uma página institucional",
    ],
  },
  {
    id: "css",
    name: "CSS",
    icon: "🎨",
    week: "Semana 1-2 - Estilização fundamental",
    tasks: [
      "Seletores CSS (classe, id, tag)",
      "Cores e backgrounds",
      "Tipografia (fontes, tamanhos, espaçamento)",
      "Box Model (margin, padding, border)",
      "Display e Position",
      "Flexbox: conceitos básicos",
      "Flexbox: alinhamento e distribuição",
      "CSS Grid: estrutura de grade",
      "CSS Grid: posicionamento de elementos",
      "Media queries e breakpoints",
      "Mobile-first approach",
      "Prática: site responsivo completo",
    ],
  },
  {
    id: "figma",
    name: "Figma",
    icon: "🎯",
    week: "Semana 3 - Design profissional",
    tasks: [
      "Interface do Figma",
      "Frames e artboards",
      "Auto-layout básico",
      "Auto-layout avançado",
      "Components e variants",
      "Design system: cores e tipografia",
      "Design system: componentes reutilizáveis",
      "Dev Mode: inspecionar propriedades",
      "Dev Mode: exportar assets",
      "Prática: converter design Figma para HTML/CSS",
    ],
  },
  {
    id: "git",
    name: "Git & GitHub",
    icon: "🔧",
    week: "Semana 4 - Controle de versão",
    tasks: [
      "Instalação e configuração do Git",
      "git init e git clone",
      "git add e git commit",
      "git status e git log",
      "Trabalhando com branches (git branch)",
      "git checkout e git switch",
      "git merge: unindo branches",
      "Resolvendo conflitos",
      "GitHub: criar repositório",
      "git push e git pull",
      "README.md e documentação",
      "Prática: versionar um projeto completo",
    ],
  },
  {
    id: "javascript",
    name: "JavaScript",
    icon: "⚡",
    week: "Semana 4 - Interatividade web",
    tasks: [
      "Variáveis (let, const, var)",
      "Tipos de dados primitivos",
      "Operadores e expressões",
      "Condicionais (if, else, switch)",
      "Loops (for, while)",
      "Funções básicas",
      "Arrow functions",
      "DOM: querySelector e getElementById",
      "DOM: addEventListener",
      "Manipulação de elementos (innerText, innerHTML)",
      "Manipulação de classes (classList)",
      "Formulários: capturar valores",
      "Validação de formulários",
      "localStorage: salvar dados",
      "localStorage: recuperar dados",
      "Prática: formulário interativo completo",
    ],
  },
]

const courseCategories = [
  // {
  //   id: "web-designer",
  //   name: "Low Code",
  //   description: "Aprenda a criar layouts modernos e responsivos com WordPress, FlutterFlow e Figma",
  //   modules: [],
  // },
  {
    id: "front-end",
    name: "Front-end",
    description: "Domine os conceitos de Html, Css, Figma, Git e Javascript para o desenvolvimento profissional",
    modules: ["html", "css", "figma", "git", "javascript"],
  },
]

class StudyManager {
  constructor() {
    this.progress = this.loadProgress()
    this.currentModule = null
    this.currentCategory = null
    this.viewMode = "categories" // "categories" or "modules"
    this.init()
  }

  init() {
    this.renderView()
    this.updateOverallProgress()
    this.setupModalListeners()
    this.setupNavigationListeners()
  }

  loadProgress() {
    const saved = localStorage.getItem("studyProgress")
    if (saved) {
      return JSON.parse(saved)
    }
    const initialProgress = {}
    studyModules.forEach((module) => {
      initialProgress[module.id] = module.tasks.map(() => false)
    })
    return initialProgress
  }

  saveProgress() {
    localStorage.setItem("studyProgress", JSON.stringify(this.progress))
  }

  calculateModuleProgress(moduleId) {
    const tasks = this.progress[moduleId]
    if (!tasks || tasks.length === 0) return 0
    const completed = tasks.filter((task) => task).length
    return Math.round((completed / tasks.length) * 100)
  }

  calculateOverallProgress() {
    let totalTasks = 0
    let completedTasks = 0

    studyModules.forEach((module) => {
      const tasks = this.progress[module.id]
      if (tasks) {
        totalTasks += tasks.length
        completedTasks += tasks.filter((task) => task).length
      }
    })

    return totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0
  }

  updateOverallProgress() {
    const percentage = this.calculateOverallProgress()
    const progressBar = document.getElementById("overallProgress")
    const progressText = document.getElementById("overallPercentage")

    if (progressBar) {
      progressBar.style.width = percentage + "%"
    }
    if (progressText) {
      progressText.textContent = percentage + "%"
    }
  }

  renderView() {
    if (this.viewMode === "categories") {
      this.renderCategories()
      document.getElementById("breadcrumb").style.display = "none"
    } else {
      this.renderModules()
      document.getElementById("breadcrumb").style.display = "block"
    }
  }

  renderCategories() {
    const container = document.getElementById("modulesContainer")
    if (!container) return

    container.innerHTML = ""

    courseCategories.forEach((category) => {
      const categoryCard = document.createElement("div")
      categoryCard.className = "module-card category-card"

      const iconImg = `<img src="/images/logo-ciber-prime.png" alt="${category.name}">`

      categoryCard.innerHTML = `
        <div class="module-header">
          <div class="module-icon">
            ${iconImg}
          </div>
          <div class="module-title">
            <h3>${category.name}</h3>
            <p class="category-description">${category.description}</p>
          </div>
        </div>
      `

      categoryCard.addEventListener("click", () => this.openCategory(category))
      container.appendChild(categoryCard)
    })
  }

  openCategory(category) {
    this.currentCategory = category
    this.viewMode = "modules"
    this.renderView()
  }

  renderModules() {
    const container = document.getElementById("modulesContainer")
    if (!container) return

    container.innerHTML = ""

    // Filter modules based on current category
    const modulesToRender = this.currentCategory
      ? studyModules.filter((module) => this.currentCategory.modules.includes(module.id))
      : studyModules

    modulesToRender.forEach((module) => {
      const moduleProgress = this.calculateModuleProgress(module.id)

      const moduleCard = document.createElement("div")
      moduleCard.className = "module-card"
      if (moduleProgress > 0) {
        moduleCard.classList.add("has-progress")
        moduleCard.style.setProperty("--progress-width", `${moduleProgress}%`)
      }

      const iconImg = `<img src="/images/logo-ciber-prime.png" alt="${module.name}" style="width: 32px; height: 32px;">`

      moduleCard.innerHTML = `
        <div class="module-header">
          <div class="module-icon">
            ${iconImg}
          </div>
          <div class="module-title">
            <span class="course-label">Curso Digital</span>
            <h3>${module.name}</h3>
            <span class="module-badge">Módulo Único</span>
          </div>
        </div>
      `

      moduleCard.addEventListener("click", () => this.openModal(module))
      container.appendChild(moduleCard)
    })
  }

  openModal(module) {
    this.currentModule = module

    document.getElementById("modalTitle").textContent = module.name
    document.getElementById("modalSubtitle").textContent = module.week

    this.renderModalTasks(module)
    this.updateModalProgress()

    document.getElementById("modalOverlay").classList.add("active")
    document.body.style.overflow = "hidden"
  }

  closeModal() {
    document.getElementById("modalOverlay").classList.remove("active")
    document.body.style.overflow = ""
    this.currentModule = null
  }

  renderModalTasks(module) {
    const modalBody = document.getElementById("modalBody")
    const taskList = document.createElement("div")
    taskList.className = "task-list"

    module.tasks.forEach((task, index) => {
      const isChecked = this.progress[module.id][index]

      const taskItem = document.createElement("label")
      taskItem.className = "task-item"

      const checkbox = document.createElement("input")
      checkbox.type = "checkbox"
      checkbox.checked = isChecked
      checkbox.addEventListener("change", () => this.handleTaskToggle(module.id, index))

      const span = document.createElement("span")
      span.textContent = task

      taskItem.appendChild(checkbox)
      taskItem.appendChild(span)
      taskList.appendChild(taskItem)
    })

    modalBody.innerHTML = ""
    modalBody.appendChild(taskList)
  }

  handleTaskToggle(moduleId, taskIndex) {
    this.progress[moduleId][taskIndex] = !this.progress[moduleId][taskIndex]
    this.saveProgress()
    this.updateModalProgress()
    this.updateOverallProgress()
    this.renderView()
  }

  updateModalProgress() {
    if (!this.currentModule) return

    const progress = this.calculateModuleProgress(this.currentModule.id)
    document.getElementById("modalProgressFill").style.width = `${progress}%`
    document.getElementById("modalProgressText").textContent = `${progress}%`
  }

  setupNavigationListeners() {
    const backButton = document.getElementById("backToCategories")
    if (backButton) {
      backButton.addEventListener("click", () => {
        this.viewMode = "categories"
        this.currentCategory = null
        this.renderView()
      })
    }
  }

  setupModalListeners() {
    const modalClose = document.getElementById("modalClose")
    const modalOverlay = document.getElementById("modalOverlay")

    if (modalClose) {
      modalClose.addEventListener("click", () => this.closeModal())
    }

    if (modalOverlay) {
      modalOverlay.addEventListener("click", (e) => {
        if (e.target.id === "modalOverlay") {
          this.closeModal()
        }
      })
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        this.closeModal()
      }
    })
  }
}

// Initialize when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  new StudyManager()
})
