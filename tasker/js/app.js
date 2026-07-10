// ===== Tasker App - Vanilla JavaScript =====
class TaskManager {
    constructor() {
        this.tasks = [];
        this.editingTaskId = null;
        this.categories = new Set();
        this.init();
    }

    init() {
        this.loadTasks();
        this.setupTheme();
        this.setupEventListeners();
        this.renderTasks();
        this.updateCategoryFilter();
        this.checkImportParam();
    }

    // ===== Theme Management =====
    setupTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        this.applyTheme(savedTheme);
    }

    applyTheme(theme) {
        if (theme === 'dark') {
            document.body.classList.add('dark-mode');
            document.getElementById('themeToggle').textContent = '☀️';
        } else {
            document.body.classList.remove('dark-mode');
            document.getElementById('themeToggle').textContent = '🌙';
        }
        localStorage.setItem('theme', theme);
    }

    toggleTheme() {
        const currentTheme = localStorage.getItem('theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme(newTheme);
    }

    // ===== Local Storage Management =====
    saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }

    loadTasks() {
        const saved = localStorage.getItem('tasks');
        this.tasks = saved ? JSON.parse(saved) : [];
        this.updateCategories();
    }

    updateCategories() {
        this.categories.clear();
        this.tasks.forEach(task => {
            if (task.category && task.category.trim()) {
                this.categories.add(task.category);
            }
        });
    }

    // ===== Event Listeners =====
    setupEventListeners() {
        // Add task button
        document.getElementById('addTaskBtn').addEventListener('click', () => this.openModal());

        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => this.toggleTheme());

        // Share/Import buttons
        document.getElementById('shareBtn').addEventListener('click', () => this.openShareModal());
        document.getElementById('importBtn').addEventListener('click', () => this.openImportModal());

        // Modal controls
        document.getElementById('modalClose').addEventListener('click', () => this.closeModal());
        document.getElementById('cancelBtn').addEventListener('click', () => this.closeModal());
        document.getElementById('shareModalClose').addEventListener('click', () => this.closeShareModal());
        document.getElementById('importModalClose').addEventListener('click', () => this.closeImportModal());

        // Form submission
        document.getElementById('taskForm').addEventListener('submit', (e) => this.handleFormSubmit(e));

        // Import/Export handlers
        document.getElementById('copyShareLink').addEventListener('click', () => this.copyShareLink());
        document.getElementById('importFromLink').addEventListener('click', () => this.importFromLink());
        document.getElementById('importFromFile').addEventListener('click', () => this.importFromFile());

        // Filters
        document.getElementById('categoryFilter').addEventListener('change', () => this.renderTasks());
        document.getElementById('statusFilter').addEventListener('change', () => this.renderTasks());

        // Modal backdrop clicks
        document.getElementById('taskModal').addEventListener('click', (e) => {
            if (e.target.id === 'taskModal') this.closeModal();
        });
        document.getElementById('shareModal').addEventListener('click', (e) => {
            if (e.target.id === 'shareModal') this.closeShareModal();
        });
        document.getElementById('importModal').addEventListener('click', (e) => {
            if (e.target.id === 'importModal') this.closeImportModal();
        });
    }

    // ===== Modal Management =====
    openModal(taskId = null) {
        this.editingTaskId = taskId;
        const modal = document.getElementById('taskModal');
        const form = document.getElementById('taskForm');
        const title = document.getElementById('modalTitle');

        form.reset();

        if (taskId) {
            // Edit mode
            title.textContent = 'Edit Task';
            const task = this.tasks.find(t => t.id === taskId);
            if (task) {
                document.getElementById('taskTitle').value = task.title;
                document.getElementById('taskDescription').value = task.description || '';
                document.getElementById('taskCategory').value = task.category || '';
                document.getElementById('taskDueDate').value = task.dueDate || '';
            }
        } else {
            // Add mode
            title.textContent = 'Add New Task';
        }

        modal.classList.remove('hidden');
        document.getElementById('taskTitle').focus();
    }

    closeModal() {
        document.getElementById('taskModal').classList.add('hidden');
        this.editingTaskId = null;
        document.getElementById('taskForm').reset();
    }

    openShareModal() {
        const shareData = this.encodeShareData();
        this.generateQRCode(shareData);
        document.getElementById('shareModal').classList.remove('hidden');
    }

    closeShareModal() {
        document.getElementById('shareModal').classList.add('hidden');
        document.getElementById('qrCodeContainer').innerHTML = '';
    }

    openImportModal() {
        document.getElementById('importModal').classList.remove('hidden');
    }

    closeImportModal() {
        document.getElementById('importModal').classList.add('hidden');
        document.getElementById('importLink').value = '';
        document.getElementById('importFile').value = '';
    }

    // ===== Share & Sync Functions =====
    encodeShareData() {
        const data = JSON.stringify(this.tasks);
        return btoa(unescape(encodeURIComponent(data)));
    }

    decodeShareData(encodedData) {
        try {
            const data = decodeURIComponent(escape(atob(encodedData)));
            return JSON.parse(data);
        } catch (e) {
            console.error('Failed to decode share data:', e);
            return null;
        }
    }

    generateQRCode(data) {
        const container = document.getElementById('qrCodeContainer');
        container.innerHTML = '';

        // Create a URL with the encoded data
        const shareUrl = `${window.location.href}?import=${encodeURIComponent(data)}`;

        // Generate QR code
        try {
            new QRCode(container, {
                text: shareUrl,
                width: 256,
                height: 256,
                colorDark: getComputedStyle(document.documentElement).getPropertyValue('--text-primary').trim(),
                colorLight: getComputedStyle(document.documentElement).getPropertyValue('--bg-white').trim(),
            });
        } catch (e) {
            console.error('QR Code generation failed:', e);
            container.innerHTML = '<p>QR Code generation failed</p>';
        }
    }

    copyShareLink() {
        const shareData = this.encodeShareData();
        const shareUrl = `${window.location.href}?import=${encodeURIComponent(shareData)}`;
        
        navigator.clipboard.writeText(shareUrl).then(() => {
            alert('Share link copied to clipboard!');
        }).catch(() => {
            alert('Failed to copy. Please try again.');
        });
    }

    checkImportParam() {
        const params = new URLSearchParams(window.location.search);
        const importData = params.get('import');

        if (importData) {
            const tasks = this.decodeShareData(importData);
            if (tasks && Array.isArray(tasks)) {
                this.showImportPreview(tasks);
            }
        }
    }

    showImportPreview(importedTasks) {
        const message = `Found ${importedTasks.length} task(s) to import.\n\nImport these tasks?`;
        if (confirm(message)) {
            this.mergeTasks(importedTasks);
        }
        // Clean up URL
        window.history.replaceState({}, document.title, window.location.pathname);
    }

    importFromLink() {
        const linkInput = document.getElementById('importLink');
        const link = linkInput.value.trim();

        if (!link) {
            alert('Please paste a share link');
            return;
        }

        try {
            const url = new URL(link);
            const importData = url.searchParams.get('import');

            if (!importData) {
                alert('Invalid share link');
                return;
            }

            const tasks = this.decodeShareData(importData);
            if (tasks && Array.isArray(tasks)) {
                this.mergeTasks(tasks);
                alert(`Successfully imported ${tasks.length} task(s)!`);
                this.closeImportModal();
            } else {
                alert('Failed to import tasks');
            }
        } catch (e) {
            alert('Invalid share link format');
        }
    }

    importFromFile() {
        const fileInput = document.getElementById('importFile');
        const file = fileInput.files[0];

        if (!file) {
            alert('Please select a file');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const tasks = JSON.parse(e.target.result);
                if (Array.isArray(tasks)) {
                    this.mergeTasks(tasks);
                    alert(`Successfully imported ${tasks.length} task(s)!`);
                    this.closeImportModal();
                } else {
                    alert('Invalid file format');
                }
            } catch (error) {
                alert('Failed to read file');
            }
        };
        reader.readAsText(file);
    }

    mergeTasks(importedTasks) {
        const existingIds = new Set(this.tasks.map(t => t.id));
        let addedCount = 0;

        importedTasks.forEach(importedTask => {
            if (!existingIds.has(importedTask.id)) {
                this.tasks.unshift(importedTask);
                addedCount++;
            }
        });

        if (addedCount > 0) {
            this.saveTasks();
            this.updateCategories();
            this.renderTasks();
            this.updateCategoryFilter();
        }
    }

    // ===== Form Handling =====
    handleFormSubmit(e) {
        e.preventDefault();

        const title = document.getElementById('taskTitle').value.trim();
        const description = document.getElementById('taskDescription').value.trim();
        const category = document.getElementById('taskCategory').value.trim();
        const dueDate = document.getElementById('taskDueDate').value;

        if (!title) {
            alert('Please enter a task title');
            return;
        }

        if (this.editingTaskId) {
            // Update existing task
            const taskIndex = this.tasks.findIndex(t => t.id === this.editingTaskId);
            if (taskIndex !== -1) {
                this.tasks[taskIndex] = {
                    ...this.tasks[taskIndex],
                    title,
                    description,
                    category,
                    dueDate,
                    updatedAt: new Date().toISOString()
                };
            }
        } else {
            // Create new task
            const newTask = {
                id: Date.now(),
                title,
                description,
                category,
                dueDate,
                completed: false,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            this.tasks.unshift(newTask);
        }

        this.saveTasks();
        this.updateCategories();
        this.renderTasks();
        this.closeModal();
        this.updateCategoryFilter();
    }

    // ===== Task Operations =====
    deleteTask(taskId) {
        if (confirm('Are you sure you want to delete this task?')) {
            this.tasks = this.tasks.filter(t => t.id !== taskId);
            this.saveTasks();
            this.updateCategories();
            this.renderTasks();
            this.updateCategoryFilter();
        }
    }

    toggleComplete(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            task.completed = !task.completed;
            task.updatedAt = new Date().toISOString();
            this.saveTasks();
            this.renderTasks();
        }
    }

    // ===== Rendering =====
    renderTasks() {
        const taskList = document.getElementById('taskList');
        const emptyState = document.getElementById('emptyState');
        taskList.innerHTML = '';

        let filteredTasks = this.getFilteredTasks();

        if (filteredTasks.length === 0) {
            emptyState.classList.remove('hidden');
            return;
        }

        emptyState.classList.add('hidden');

        filteredTasks.forEach(task => {
            const taskElement = this.createTaskElement(task);
            taskList.appendChild(taskElement);
        });
    }

    getFilteredTasks() {
        let filtered = [...this.tasks];

        // Filter by category
        const categoryFilter = document.getElementById('categoryFilter').value;
        if (categoryFilter) {
            filtered = filtered.filter(t => t.category === categoryFilter);
        }

        // Filter by status
        const statusFilter = document.getElementById('statusFilter').value;
        if (statusFilter === 'active') {
            filtered = filtered.filter(t => !t.completed);
        } else if (statusFilter === 'completed') {
            filtered = filtered.filter(t => t.completed);
        }

        return filtered;
    }

    createTaskElement(task) {
        const template = document.getElementById('taskTemplate');
        const taskElement = template.content.cloneNode(true);

        const taskItem = taskElement.querySelector('.task-item');
        taskItem.dataset.taskId = task.id;
        if (task.completed) taskItem.classList.add('completed');

        // Checkbox
        const checkbox = taskElement.querySelector('.task-complete-checkbox');
        checkbox.checked = task.completed;
        checkbox.addEventListener('change', () => this.toggleComplete(task.id));

        // Title
        taskElement.querySelector('.task-title').textContent = task.title;

        // Description
        const descElement = taskElement.querySelector('.task-description');
        if (task.description) {
            descElement.textContent = task.description;
        } else {
            descElement.style.display = 'none';
        }

        // Category
        const categoryElement = taskElement.querySelector('.task-category');
        if (task.category) {
            categoryElement.textContent = `📁 ${task.category}`;
        } else {
            categoryElement.style.display = 'none';
        }

        // Due Date
        const dueDateElement = taskElement.querySelector('.task-due-date');
        if (task.dueDate) {
            const dueDate = new Date(task.dueDate);
            const formattedDate = dueDate.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: dueDate.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined
            });
            dueDateElement.textContent = `📅 ${formattedDate}`;
        } else {
            dueDateElement.style.display = 'none';
        }

        // Edit button
        taskElement.querySelector('.btn-edit').addEventListener('click', () => this.openModal(task.id));

        // Delete button
        taskElement.querySelector('.btn-delete').addEventListener('click', () => this.deleteTask(task.id));

        return taskElement;
    }

    // ===== Category Filter Update =====
    updateCategoryFilter() {
        const select = document.getElementById('categoryFilter');
        const currentValue = select.value;
        
        // Keep the "All Categories" option
        select.innerHTML = '<option value="">All Categories</option>';

        // Add category options
        const sortedCategories = Array.from(this.categories).sort();
        sortedCategories.forEach(category => {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = category;
            select.appendChild(option);
        });

        // Restore selection if it still exists
        if (currentValue && Array.from(this.categories).includes(currentValue)) {
            select.value = currentValue;
        } else {
            select.value = '';
        }
    }
}

// ===== Initialize App =====
document.addEventListener('DOMContentLoaded', () => {
    new TaskManager();
});
