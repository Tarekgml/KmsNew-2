// البيانات والترجمة
const translations = {
    ar: {
        // عناصر التحكم
        "addCustomer": "إضافة عميل جديد",
        "searchPlaceholder": "ابحث عن عميل بالاسم أو الكود...",
        "filterAll": "الجميع",
        "exportData": "تصدير البيانات",
        "importData": "استيراد بيانات",
        "english": "English",
        "arabic": "العربية",
        
        // الإحصائيات
        "totalCustomers": "إجمالي العملاء",
        "individualCustomers": "عملاء أفراد",
        "companyCustomers": "عملاء شركات",
        "expiringContracts": "عقود تنتهي قريباً",
        
        // النماذج
        "addCustomerTitle": "إضافة عميل جديد",
        "editCustomerTitle": "تعديل بيانات العميل",
        "name": "الاسم",
        "code": "كود العميل",
        "phone": "رقم التليفون",
        "status": "الحالة",
        "selectStatus": "اختر الحالة",
        "individual": "فرد",
        "company": "شركة",
        "address": "العنوان",
        "location": "رابط اللوكيشن (خرائط جوجل)",
        "contractStart": "عقد الصيانة يبدأ من تاريخ",
        "contractEnd": "عقد الصيانة ينتهي في تاريخ",
        "paymentDate": "موعد التسديد أو الدفعة",
        "notes": "ملاحظات",
        "cancel": "إلغاء",
        "saveCustomer": "حفظ العميل",
        "requiredField": "هذا الحقل مطلوب",
        
        // تفاصيل العميل
        "call": "اتصال هاتف",
        "whatsapp": "مراسلة واتساب",
        "goLocation": "الذهاب للوكيشن",
        "editData": "تعديل بيانات",
        
        // تأكيد الحذف
        "confirmDelete": "تأكيد الحذف",
        "deleteMessage": "هل أنت متأكد من حذف هذا العميل؟ لا يمكن التراجع عن هذا الإجراء.",
        "deleteCancel": "إلغاء",
        "deleteConfirm": "حذف",
        
        // استيراد البيانات
        "importDataTitle": "استيراد بيانات العملاء",
        "importMessage": "اختر ملف XLSX يحتوي على بيانات العملاء للاستيراد:",
        "importNote": "ملاحظة: البيانات الموجودة حالياً سيتم استبدالها بالبيانات الجديدة.",
        "importCancel": "إلغاء",
        "importConfirm": "استيراد",
        
        // رسائل
        "noCustomers": "لا توجد عملاء لعرضهم. أضف عميلاً جديداً للبدء.",
        "customerAdded": "تمت إضافة العميل بنجاح",
        "customerUpdated": "تم تحديث بيانات العميل بنجاح",
        "customerDeleted": "تم حذف العميل بنجاح",
        "dataExported": "تم تصدير البيانات بنجاح",
        "dataImported": "تم استيراد البيانات بنجاح",
        "invalidFile": "الملف غير صالح. يرجى اختيار ملف XLSX صحيح.",
        "error": "حدث خطأ",
        
        // تواريخ
        "noDate": "-",
        "noNotes": "لا توجد ملاحظات"
    },
    en: {
        // Controls
        "addCustomer": "Add New Customer",
        "searchPlaceholder": "Search customer by name or code...",
        "filterAll": "All",
        "exportData": "Export Data",
        "importData": "Import Data",
        "english": "English",
        "arabic": "العربية",
        
        // Statistics
        "totalCustomers": "Total Customers",
        "individualCustomers": "Individual Customers",
        "companyCustomers": "Company Customers",
        "expiringContracts": "Expiring Contracts",
        
        // Forms
        "addCustomerTitle": "Add New Customer",
        "editCustomerTitle": "Edit Customer",
        "name": "Name",
        "code": "Customer Code",
        "phone": "Phone Number",
        "status": "Status",
        "selectStatus": "Select Status",
        "individual": "Individual",
        "company": "Company",
        "address": "Address",
        "location": "Location Link (Google Maps)",
        "contractStart": "Maintenance Contract Start Date",
        "contractEnd": "Maintenance Contract End Date",
        "paymentDate": "Payment Date",
        "notes": "Notes",
        "cancel": "Cancel",
        "saveCustomer": "Save Customer",
        "requiredField": "This field is required",
        
        // Customer Details
        "call": "Phone Call",
        "whatsapp": "WhatsApp Message",
        "goLocation": "Go to Location",
        "editData": "Edit Data",
        
        // Delete Confirmation
        "confirmDelete": "Confirm Delete",
        "deleteMessage": "Are you sure you want to delete this customer? This action cannot be undone.",
        "deleteCancel": "Cancel",
        "deleteConfirm": "Delete",
        
        // Import Data
        "importDataTitle": "Import Customer Data",
        "importMessage": "Select an XLSX file containing customer data to import:",
        "importNote": "Note: Current data will be replaced with the new data.",
        "importCancel": "Cancel",
        "importConfirm": "Import",
        
        // Messages
        "noCustomers": "No customers to display. Add a new customer to start.",
        "customerAdded": "Customer added successfully",
        "customerUpdated": "Customer updated successfully",
        "customerDeleted": "Customer deleted successfully",
        "dataExported": "Data exported successfully",
        "dataImported": "Data imported successfully",
        "invalidFile": "Invalid file. Please select a valid XLSX file.",
        "error": "Error",
        
        // Dates
        "noDate": "-",
        "noNotes": "No notes"
    }
};

// حالة التطبيق
let currentLanguage = 'ar';
let customers = JSON.parse(localStorage.getItem('kms_customers')) || [];
let currentCustomerId = null;
let customerToDelete = null;
let selectedFile = null;
let chartsInstances = {};
let notifications = [];

// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', function() {
    initApp();
    renderCustomerCards();
    updateStats();
});

// تهيئة التطبيق
function initApp() {
    // إضافة بعض البيانات الافتراضية إذا لم تكن هناك بيانات
    if (customers.length === 0) {
        addSampleData();
    }
    
    // إضافة مستمعي الأحداث
    document.getElementById('addCustomerBtn').addEventListener('click', openAddCustomerModal);
    document.getElementById('closeModalBtn').addEventListener('click', closeCustomerModal);
    document.getElementById('cancelBtn').addEventListener('click', closeCustomerModal);
    document.getElementById('customerForm').addEventListener('submit', saveCustomer);
    document.getElementById('searchInput').addEventListener('input', filterCustomers);
    document.getElementById('statusFilter').addEventListener('change', filterCustomers);
    document.getElementById('exportBtn').addEventListener('click', exportData);
    document.getElementById('importBtn').addEventListener('click', openImportModal);
    document.getElementById('closeImportModalBtn').addEventListener('click', closeImportModal);
    document.getElementById('cancelImportBtn').addEventListener('click', closeImportModal);
    document.getElementById('confirmImportBtn').addEventListener('click', importData);
    document.getElementById('toggleLanguage').addEventListener('click', toggleLanguage);
    
    // مستمعي أحداث الإشعارات
    document.getElementById('notificationsBtn').addEventListener('click', toggleNotificationsDropdown);
    document.getElementById('closeNotificationsBtn').addEventListener('click', closeNotificationsDropdown);
    
    // مستمعي أحداث مواعيد السداد
    document.getElementById('paymentAlertsBtn').addEventListener('click', togglePaymentAlertsDropdown);
    document.getElementById('closePaymentAlertsBtn').addEventListener('click', closePaymentAlertsDropdown);
    
    // إغلاق قائمة الإشعارات عند الضغط خارجها
    document.addEventListener('click', function(event) {
        const notificationsContainer = document.querySelector('.notifications-container');
        const notificationsDropdown = document.getElementById('notificationsDropdown');
        
        if (!notificationsContainer.contains(event.target) && notificationsDropdown.classList.contains('active')) {
            closeNotificationsDropdown();
        }
    });
    
    // إغلاق قائمة مواعيد السداد عند الضغط خارجها
    document.addEventListener('click', function(event) {
        const paymentAlertsContainer = document.querySelector('.payment-alerts-container');
        const paymentAlertsDropdown = document.getElementById('paymentAlertsDropdown');
        
        if (!paymentAlertsContainer.contains(event.target) && paymentAlertsDropdown.classList.contains('active')) {
            closePaymentAlertsDropdown();
        }
    });
    
    // مستمعي أحداث تحميل الملفات
    document.getElementById('fileUpload').addEventListener('change', handleFileSelect);
    document.getElementById('removeFileBtn').addEventListener('click', removeFile);
    
    // مستمعي أحداث التقارير
    document.getElementById('reportsBtn').addEventListener('click', openReportsModal);
    document.getElementById('closeReportsModalBtn').addEventListener('click', closeReportsModal);
    document.getElementById('closeReportsBtn').addEventListener('click', closeReportsModal);
    document.getElementById('printReportBtn').addEventListener('click', printReport);
    document.getElementById('downloadPdfBtn').addEventListener('click', downloadReportAsPdf);
    
    // مستمعي أحداث التبويبات
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const tabName = e.target.getAttribute('data-tab');
            switchTab(tabName);
        });
    });
    
    // التحقق من التنبيهات الذكية كل 5 دقائق
    setInterval(checkSmartAlerts, 5 * 60 * 1000);
    checkSmartAlerts();
    
    // تهيئة تنبيهات مواعيد السداد
    initializePaymentAlerts();

    
    // تحديث اللغة
    updateLanguage();
}

// إضافة بيانات عينة
function addSampleData() {
    const sampleCustomers = [
        {
            id: generateId(),
            name: "أحمد محمد",
            code: "CUST-001",
            phone: "+966501234567",
            status: "فرد",
            address: "الرياض، حي العليا",
            location: "https://maps.google.com/?q=الرياض+حي+العليا",
            contractStart: "2024-01-01",
            contractEnd: "2024-12-31",
            paymentDate: "2024-06-30",
            notes: "يفضل الاتصال في المساء",
            createdAt: new Date().toISOString()
        },
        {
            id: generateId(),
            name: "شركة التقنية المتقدمة",
            code: "CUST-002",
            phone: "+966112345678",
            status: "شركة",
            address: "جدة، حي الصفا",
            location: "https://maps.google.com/?q=جدة+حي+الصفا",
            contractStart: "2024-03-01",
            contractEnd: "2025-02-28",
            paymentDate: "2024-09-30",
            notes: "عقد سنوي مع تجديد تلقائي",
            createdAt: new Date().toISOString()
        },
        {
            id: generateId(),
            name: "سارة خالد",
            code: "CUST-003",
            phone: "+966551234567",
            status: "فرد",
            address: "الدمام، حي النخيل",
            location: "https://maps.google.com/?q=الدمام+حي+النخيل",
            contractStart: "2024-02-15",
            contractEnd: "2024-08-14",
            paymentDate: "2024-05-15",
            notes: "",
            createdAt: new Date().toISOString()
        }
    ];
    
    customers = sampleCustomers;
    saveCustomersToStorage();
}

// توليد معرف فريد
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// حفظ العملاء في التخزين المحلي
function saveCustomersToStorage() {
    localStorage.setItem('kms_customers', JSON.stringify(customers));
}

// عرض بطاقات العملاء
function renderCustomerCards(filteredCustomers = null) {
    const cardsContainer = document.getElementById('cardsContainer');
    const customersToDisplay = filteredCustomers || customers;
    
    if (customersToDisplay.length === 0) {
        cardsContainer.innerHTML = `<p class="no-data">${translate('noCustomers')}</p>`;
        return;
    }
    
    let cardsHTML = '';
    
    customersToDisplay.forEach(customer => {
        const contractEndDate = customer.contractEnd ? new Date(customer.contractEnd) : null;
        const today = new Date();
        const thirtyDaysFromNow = new Date();
        thirtyDaysFromNow.setDate(today.getDate() + 30);
        
        let contractClass = '';
        let contractText = customer.contractEnd ? formatDate(customer.contractEnd) : translate('noDate');
        
        if (contractEndDate && contractEndDate < today) {
            contractClass = 'warning';
            contractText = `منتهي منذ ${Math.floor((today - contractEndDate) / (1000 * 60 * 60 * 24))} يوم`;
        } else if (contractEndDate && contractEndDate < thirtyDaysFromNow) {
            contractClass = 'warning';
            const daysLeft = Math.floor((contractEndDate - today) / (1000 * 60 * 60 * 24));
            contractText = `ينتهي خلال ${daysLeft} يوم`;
        }
        
        cardsHTML += `
            <div class="customer-card ${customer.status === 'فرد' ? 'individual' : 'company'}" data-id="${customer.id}" onclick="viewCustomerDetails('${customer.id}')">
                <div class="card-header">
                    <h3>${customer.name}</h3>
                    <div class="card-code">${customer.code}</div>
                </div>
                <div class="card-body">
                    <div class="card-info">
                        <div class="card-info-item">
                            <i class="fas fa-phone"></i>
                            <span>${customer.phone}</span>
                        </div>
                        <div class="card-info-item">
                            <i class="fas ${customer.status === 'فرد' ? 'fa-user' : 'fa-building'}"></i>
                            <span>${customer.status}</span>
                        </div>
                        ${customer.address ? `
                        <div class="card-info-item">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${customer.address}</span>
                        </div>
                        ` : ''}
                    </div>
                </div>
                <div class="card-footer">
                    <div class="contract-info ${contractClass}">
                        <i class="fas fa-file-contract"></i>
                        <span>${contractText}</span>
                    </div>
                    <div class="card-actions">
                        <button class="view-btn" title="عرض التفاصيل" onclick="viewCustomerDetails('${customer.id}')">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="edit-btn" title="تعديل" onclick="editCustomer('${customer.id}')">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="delete-btn" title="حذف" onclick="confirmDeleteCustomer('${customer.id}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    
    cardsContainer.innerHTML = cardsHTML;
}

// تحديث الإحصائيات
function updateStats() {
    const totalCustomers = customers.length;
    const individualCustomers = customers.filter(c => c.status === 'فرد').length;
    const companyCustomers = customers.filter(c => c.status === 'شركة').length;
    
    // حساب العقود المنتهية قريباً (خلال 30 يوم)
    const today = new Date();
    const thirtyDaysFromNow = new Date();
    thirtyDaysFromNow.setDate(today.getDate() + 30);
    
    const expiringContracts = customers.filter(customer => {
        if (!customer.contractEnd) return false;
        const contractEndDate = new Date(customer.contractEnd);
        return contractEndDate > today && contractEndDate < thirtyDaysFromNow;
    }).length;
    
    document.getElementById('totalCustomers').textContent = totalCustomers;
    document.getElementById('individualCustomers').textContent = individualCustomers;
    document.getElementById('companyCustomers').textContent = companyCustomers;
    document.getElementById('expiringContracts').textContent = expiringContracts;
}

// فتح نموذج إضافة عميل
function openAddCustomerModal() {
    currentCustomerId = null;
    document.getElementById('modalTitle').textContent = translate('addCustomerTitle');
    document.getElementById('customerForm').reset();
    document.getElementById('fileInfo').style.display = 'none';
    removeFile();
    document.getElementById('customerModal').style.display = 'flex';
}

// فتح نموذج تعديل عميل
function editCustomer(id) {
    const customer = customers.find(c => c.id === id);
    if (!customer) return;
    
    currentCustomerId = id;
    document.getElementById('modalTitle').textContent = translate('editCustomerTitle');
    
    // تعبئة النموذج ببيانات العميل
    document.getElementById('name').value = customer.name;
    document.getElementById('code').value = customer.code;
    document.getElementById('phone').value = customer.phone;
    document.getElementById('status').value = customer.status;
    document.getElementById('address').value = customer.address || '';
    document.getElementById('location').value = customer.location || '';
    document.getElementById('contractStart').value = customer.contractStart || '';
    document.getElementById('contractEnd').value = customer.contractEnd || '';
    document.getElementById('paymentDate').value = customer.paymentDate || '';
    document.getElementById('renewalDate').value = customer.renewalDate || '';
    document.getElementById('notes').value = customer.notes || '';
    
    // عرض الملف إذا كان موجوداً
    if (customer.fileName) {
        document.getElementById('fileName').textContent = customer.fileName;
        document.getElementById('fileInfo').style.display = 'flex';
        selectedFile = null; // إعادة تعيين المتغير
    } else {
        document.getElementById('fileInfo').style.display = 'none';
        selectedFile = null;
    }
    
    document.getElementById('customerModal').style.display = 'flex';
}

// إغلاق نموذج العميل
function closeCustomerModal() {
    document.getElementById('customerModal').style.display = 'none';
}

// حفظ العميل
function saveCustomer(e) {
    e.preventDefault();
    
    const customerData = {
        name: document.getElementById('name').value.trim(),
        code: document.getElementById('code').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        status: document.getElementById('status').value,
        address: document.getElementById('address').value.trim(),
        location: document.getElementById('location').value.trim(),
        contractStart: document.getElementById('contractStart').value,
        contractEnd: document.getElementById('contractEnd').value,
        paymentDate: document.getElementById('paymentDate').value,
        renewalDate: document.getElementById('renewalDate').value,
        notes: document.getElementById('notes').value.trim(),
        fileName: selectedFile ? selectedFile.name : '',
        fileData: null,
        createdAt: new Date().toISOString()
    };
    
    // التحقق من البيانات المطلوبة
    if (!customerData.name || !customerData.code || !customerData.phone || !customerData.status) {
        showNotification(translate('requiredField'), 'error');
        return;
    }
    
    // قراءة ملف وتحويله إلى Base64
    if (selectedFile) {
        const reader = new FileReader();
        reader.onload = function(e) {
            customerData.fileData = e.target.result;
            saveCustomerData(customerData);
        };
        reader.readAsDataURL(selectedFile);
    } else {
        saveCustomerData(customerData);
    }
}

// حفظ بيانات العميل
function saveCustomerData(customerData) {
    if (currentCustomerId) {
        // تحديث عميل موجود
        const index = customers.findIndex(c => c.id === currentCustomerId);
        if (index !== -1) {
            customerData.id = currentCustomerId;
            customerData.createdAt = customers[index].createdAt;
            customers[index] = customerData;
            showNotification(translate('customerUpdated'), 'success');
            addNotification(
                currentCustomerId,
                customerData.name,
                'warning',
                '✏️ تم تعديل البيانات',
                `تم تحديث بيانات ${customerData.name}`
            );
        }
    } else {
        // إضافة عميل جديد
        customerData.id = generateId();
        customers.push(customerData);
        showNotification(translate('customerAdded'), 'success');
        addNotification(
            customerData.id,
            customerData.name,
            'warning',
            '👤 عميل جديد',
            `تمت إضافة ${customerData.name} كعميل جديد`
        );
    }
    
    saveCustomersToStorage();
    renderCustomerCards();
    updateStats();
    updatePaymentAlerts();
    closeCustomerModal();
    removeFile();
}

// تصفية العملاء
function filterCustomers() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const statusFilter = document.getElementById('statusFilter').value;
    
    let filtered = customers;
    
    // التصفية حسب البحث
    if (searchTerm) {
        filtered = filtered.filter(customer => 
            customer.name.toLowerCase().includes(searchTerm) || 
            customer.code.toLowerCase().includes(searchTerm) ||
            customer.phone.includes(searchTerm)
        );
    }
    
    // التصفية حسب الحالة
    if (statusFilter !== 'all') {
        filtered = filtered.filter(customer => customer.status === statusFilter);
    }
    
    renderCustomerCards(filtered);
}

// تأكيد حذف العميل
function confirmDeleteCustomer(id) {
    customerToDelete = id;
    document.getElementById('deleteModal').style.display = 'flex';
    
    // إضافة مستمعي الأحداث
    document.getElementById('closeDeleteModalBtn').addEventListener('click', closeDeleteModal);
    document.getElementById('cancelDeleteBtn').addEventListener('click', closeDeleteModal);
    document.getElementById('confirmDeleteBtn').addEventListener('click', deleteCustomer);
}

// إغلاق نموذج تأكيد الحذف
function closeDeleteModal() {
    document.getElementById('deleteModal').style.display = 'none';
    customerToDelete = null;
}

// حذف العميل
function deleteCustomer() {
    if (!customerToDelete) return;
    
    const customer = customers.find(c => c.id === customerToDelete);
    customers = customers.filter(c => c.id !== customerToDelete);
    
    saveCustomersToStorage();
    renderCustomerCards();
    updateStats();
    updatePaymentAlerts();
    
    if (customer) {
        addNotification(
            customerToDelete,
            customer.name,
            'danger',
            '🗑️ تم الحذف',
            `تم حذف ${customer.name} من قائمة العملاء`
        );
    }
    
    showNotification(translate('customerDeleted'), 'success');
    closeDeleteModal();
}

// عرض تفاصيل العميل
function viewCustomerDetails(id) {
    const customer = customers.find(c => c.id === id);
    if (!customer) return;
    
    // تعبئة البيانات
    document.getElementById('detailName').textContent = customer.name;
    document.getElementById('detailCode').textContent = customer.code;
    document.getElementById('detailPhone').textContent = customer.phone;
    document.getElementById('detailStatus').textContent = customer.status;
    document.getElementById('detailAddress').textContent = customer.address || translate('noDate');
    document.getElementById('detailContractStart').textContent = customer.contractStart ? formatDate(customer.contractStart) : translate('noDate');
    document.getElementById('detailContractEnd').textContent = customer.contractEnd ? formatDate(customer.contractEnd) : translate('noDate');
    document.getElementById('detailPaymentDate').textContent = customer.paymentDate ? formatDate(customer.paymentDate) : translate('noDate');
    document.getElementById('detailRenewalDate').textContent = customer.renewalDate ? formatDate(customer.renewalDate) : translate('noDate');
    document.getElementById('detailNotes').textContent = customer.notes || translate('noNotes');
    
    // عرض أو إخفاء قسم الملف
    if (customer.fileName && customer.fileData) {
        document.getElementById('detailFileSection').style.display = 'flex';
        document.getElementById('detailFileName').textContent = customer.fileName;
        
        // تحديث أيقونة الملف بناءً على النوع
        const fileExtension = customer.fileName.split('.').pop().toLowerCase();
        const fileIcons = {
            'pdf': 'fa-file-pdf',
            'doc': 'fa-file-word',
            'docx': 'fa-file-word',
            'xls': 'fa-file-excel',
            'xlsx': 'fa-file-excel',
            'jpg': 'fa-file-image',
            'jpeg': 'fa-file-image',
            'png': 'fa-file-image',
            'gif': 'fa-file-image'
        };
        
        const iconClass = fileIcons[fileExtension] || 'fa-file';
        const fileIcon = document.getElementById('detailFileIcon');
        fileIcon.className = 'fas ' + iconClass;
    } else {
        document.getElementById('detailFileSection').style.display = 'none';
    }
    
    // إضافة مستمعي الأحداث للأزرار
    const callBtn = document.getElementById('callBtn');
    const whatsappBtn = document.getElementById('whatsappBtn');
    const locationBtn = document.getElementById('locationBtn');
    const editBtn = document.getElementById('editBtn');
    const closeBtn = document.getElementById('closeDetailModalBtn');
    const downloadBtn = document.getElementById('downloadFileBtn');
    
    // إزالة المستمعين السابقين
    callBtn.replaceWith(callBtn.cloneNode(true));
    whatsappBtn.replaceWith(whatsappBtn.cloneNode(true));
    locationBtn.replaceWith(locationBtn.cloneNode(true));
    editBtn.replaceWith(editBtn.cloneNode(true));
    closeBtn.replaceWith(closeBtn.cloneNode(true));
    downloadBtn.replaceWith(downloadBtn.cloneNode(true));
    
    // إضافة مستمعي الأحداث الجدد
    document.getElementById('callBtn').addEventListener('click', () => callCustomer(customer.phone));
    document.getElementById('whatsappBtn').addEventListener('click', () => whatsappCustomer(customer.phone));
    document.getElementById('locationBtn').addEventListener('click', () => openLocation(customer.location));
    document.getElementById('editBtn').addEventListener('click', () => {
        closeDetailModal();
        editCustomer(id);
    });
    document.getElementById('closeDetailModalBtn').addEventListener('click', closeDetailModal);
    document.getElementById('downloadFileBtn').addEventListener('click', () => downloadCustomerFile(customer));
    
    // فتح النموذج
    document.getElementById('detailModal').style.display = 'flex';
}

// إغلاق نموذج التفاصيل
function closeDetailModal() {
    document.getElementById('detailModal').style.display = 'none';
}

// الاتصال بالعميل
function callCustomer(phone) {
    window.open(`tel:${phone}`, '_blank');
}

// مراسلة العميل على واتساب
function whatsappCustomer(phone) {
    // إزالة الرمز الدولي إذا كان موجوداً
    const cleanPhone = phone.replace('+', '');
    window.open(`https://wa.me/${cleanPhone}`, '_blank');
}

// فتح الموقع
function openLocation(locationUrl) {
    if (locationUrl) {
        window.open(locationUrl, '_blank');
    } else {
        showNotification(translate('error'), 'error');
    }
}

// تصدير البيانات
function exportData() {
    const ws = XLSX.utils.json_to_sheet(customers);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "العملاء");
    
    const exportFileDefaultName = `kms_customers_${new Date().toISOString().split('T')[0]}.xlsx`;
    XLSX.writeFile(wb, exportFileDefaultName);
    
    addNotification(
        'export',
        'النظام',
        'warning',
        '📥 تم التصدير',
        `تم تصدير ${customers.length} عميل بنجاح`
    );
    
    showNotification(translate('dataExported'), 'success');
}

// فتح نموذج استيراد البيانات
function openImportModal() {
    document.getElementById('importModal').style.display = 'flex';
    document.getElementById('fileInput').value = '';
}

// إغلاق نموذج استيراد البيانات
function closeImportModal() {
    document.getElementById('importModal').style.display = 'none';
}

// استيراد البيانات
function importData() {
    const fileInput = document.getElementById('fileInput');
    const file = fileInput.files[0];
    
    if (!file) {
        showNotification(translate('invalidFile'), 'error');
        return;
    }
    
    // التحقق من صيغة الملف
    if (!file.name.toLowerCase().endsWith('.xlsx') && !file.name.toLowerCase().endsWith('.xls')) {
        showNotification('يرجى استخدام ملف بصيغة Excel (.xlsx أو .xls)', 'error');
        return;
    }
    
    const reader = new FileReader();
    
    reader.onload = function(e) {
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            const sheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[sheetName];
            const importedData = XLSX.utils.sheet_to_json(worksheet);
            
            // التحقق من أن البيانات هي مصفوفة
            if (!Array.isArray(importedData) || importedData.length === 0) {
                throw new Error('Invalid data format');
            }
            
            // استبدال البيانات الحالية
            customers = importedData;
            saveCustomersToStorage();
            renderCustomerCards();
            updateStats();
            updatePaymentAlerts();
            
            addNotification(
                'import',
                'النظام',
                'warning',
                '📤 تم استيراد البيانات',
                `تم استيراد ${importedData.length} عميل بنجاح`
            );
            
            showNotification(translate('dataImported'), 'success');
            closeImportModal();
        } catch (error) {
            console.error('Error importing data:', error);
            showNotification(translate('invalidFile'), 'error');
        }
    };
    
    reader.readAsArrayBuffer(file);
}

// تبديل اللغة
function toggleLanguage() {
    currentLanguage = currentLanguage === 'ar' ? 'en' : 'ar';
    updateLanguage();
}

// تحديث اللغة
function updateLanguage() {
    const dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
    document.documentElement.lang = currentLanguage;
    
    // تحديث نص زر تبديل اللغة
    const toggleBtn = document.getElementById('toggleLanguage');
    toggleBtn.innerHTML = `<i class="fas fa-language"></i><span>${currentLanguage === 'ar' ? 'English' : 'العربية'}</span>`;
    
    // تحديث جميع النصوص المترجمة
    Object.keys(translations[currentLanguage]).forEach(key => {
        const elements = document.querySelectorAll(`[data-translate="${key}"]`);
        elements.forEach(element => {
            element.textContent = translate(key);
        });
    });
    
    // تحديث النصوص غير المرتبطة بسمة data-translate
    document.getElementById('addCustomerBtn').querySelector('span').textContent = translate('addCustomer');
    document.getElementById('searchInput').placeholder = translate('searchPlaceholder');
    document.querySelectorAll('#statusFilter option')[0].textContent = translate('filterAll');
    document.getElementById('exportBtn').querySelector('span').textContent = translate('exportData');
    document.getElementById('importBtn').querySelector('span').textContent = translate('importData');
    
    // تحديث الإحصائيات
    document.querySelectorAll('.stat-card p')[0].textContent = translate('totalCustomers');
    document.querySelectorAll('.stat-card p')[1].textContent = translate('individualCustomers');
    document.querySelectorAll('.stat-card p')[2].textContent = translate('companyCustomers');
    document.querySelectorAll('.stat-card p')[3].textContent = translate('expiringContracts');
    
    // إعادة عرض البطاقات لتحديث التواريخ والنصوص
    renderCustomerCards();
}

// ترجمة النصوص
function translate(key) {
    return translations[currentLanguage][key] || key;
}

// تنسيق التاريخ
function formatDate(dateString) {
    if (!dateString) return translate('noDate');
    
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return translate('noDate');
    
    if (currentLanguage === 'ar') {
        return date.toLocaleDateString('ar-SA');
    } else {
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    }
}

// عرض الإشعارات
function showNotification(message, type) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification ${type}`;
    
    setTimeout(() => {
        notification.className = 'notification';
    }, 3000);
}

// معالجة تحميل الملفات
function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        selectedFile = file;
        document.getElementById('fileName').textContent = file.name;
        document.getElementById('fileInfo').style.display = 'flex';
    }
}

// إزالة الملف المحمل
function removeFile() {
    selectedFile = null;
    document.getElementById('fileUpload').value = '';
    document.getElementById('fileInfo').style.display = 'none';
    document.getElementById('fileName').textContent = '';
}

// تحميل ملف العميل
function downloadCustomerFile(customer) {
    if (!customer.fileData) return;
    
    const link = document.createElement('a');
    link.href = customer.fileData;
    link.download = customer.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// ======================== دوال إدارة الإشعارات ========================

// تبديل قائمة الإشعارات
function toggleNotificationsDropdown() {
    const dropdown = document.getElementById('notificationsDropdown');
    dropdown.classList.toggle('active');
}

// إغلاق قائمة الإشعارات
function closeNotificationsDropdown() {
    const dropdown = document.getElementById('notificationsDropdown');
    dropdown.classList.remove('active');
}

// ======================== دوال إدارة مواعيد السداد ========================

// تبديل قائمة مواعيد السداد
function togglePaymentAlertsDropdown() {
    const dropdown = document.getElementById('paymentAlertsDropdown');
    dropdown.classList.toggle('active');
}

// إغلاق قائمة مواعيد السداد
function closePaymentAlertsDropdown() {
    const dropdown = document.getElementById('paymentAlertsDropdown');
    dropdown.classList.remove('active');
}

// حساب مواعيد السداد وعرضها
function updatePaymentAlerts() {
    const paymentAlerts = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    customers.forEach(customer => {
        if (!customer.renewalDate || !customer.renewalDate.trim()) return;
        
        try {
            const renewalDate = new Date(customer.renewalDate);
            if (isNaN(renewalDate.getTime())) return;
            
            renewalDate.setHours(0, 0, 0, 0);
            const daysUntilRenewal = Math.ceil((renewalDate - today) / (1000 * 60 * 60 * 24));
            
            // إضافة التنبيه إذا كان موعد السداد خلال 30 يوم
            if (daysUntilRenewal <= 30 && daysUntilRenewal > 0) {
                paymentAlerts.push({
                    id: customer.id,
                    name: customer.name,
                    renewalDate: customer.renewalDate,
                    daysUntilRenewal: daysUntilRenewal,
                    isUrgent: daysUntilRenewal <= 7
                });
            } else if (daysUntilRenewal <= 0) {
                // موعد السداد انقضى
                paymentAlerts.push({
                    id: customer.id,
                    name: customer.name,
                    renewalDate: customer.renewalDate,
                    daysUntilRenewal: daysUntilRenewal,
                    isUrgent: true,
                    isOverdue: true
                });
            }
        } catch (error) {
            console.error('Error processing renewal date:', error);
        }
    });
    
    // ترتيب التنبيهات حسب الأيام الأقرب
    paymentAlerts.sort((a, b) => {
        if (b.isUrgent !== a.isUrgent) return b.isUrgent - a.isUrgent;
        return a.daysUntilRenewal - b.daysUntilRenewal;
    });
    
    renderPaymentAlerts(paymentAlerts);
    updatePaymentBadge(paymentAlerts);
}

// عرض مواعيد السداد في القائمة المنسدلة
function renderPaymentAlerts(paymentAlerts) {
    const alertsList = document.getElementById('paymentAlertsList');
    
    if (paymentAlerts.length === 0) {
        alertsList.innerHTML = '<p class="no-alerts">لا توجد مواعيد سداد قادمة</p>';
        return;
    }
    
    let html = '';
    paymentAlerts.forEach(alert => {
        const urgentClass = alert.isUrgent ? 'urgent' : '';
        const statusText = alert.isOverdue 
            ? `⏰ انقضى منذ ${Math.abs(alert.daysUntilRenewal)} أيام` 
            : `📅 ${alert.daysUntilRenewal} أيام`;
        
        html += `
            <div class="payment-alert-item ${urgentClass}" onclick="goToPaymentCustomer('${alert.id}')">
                <div class="payment-icon">
                    <i class="fas fa-calendar-check"></i>
                </div>
                <div class="payment-content">
                    <strong>${alert.name}</strong>
                    <p>${statusText}</p>
                    <small>${new Date(alert.renewalDate).toLocaleDateString('ar-SA')}</small>
                </div>
            </div>
        `;
    });
    
    alertsList.innerHTML = html;
}

// تحديث شارة عدد مواعيد السداد
function updatePaymentBadge(paymentAlerts) {
    const badge = document.getElementById('paymentBadge');
    const urgentCount = paymentAlerts.filter(a => a.isUrgent).length;
    
    if (urgentCount > 0) {
        badge.textContent = urgentCount > 99 ? '99+' : urgentCount;
        badge.classList.remove('hidden');
    } else {
        badge.classList.add('hidden');
    }
}

// الذهاب إلى عميل من خلال موعد السداد
function goToPaymentCustomer(customerId) {
    closePaymentAlertsDropdown();
    viewCustomerDetails(customerId);
}

// إضافة حقل موعد السداد إلى نموذج العميل (سيتم إضافته في renderCustomerModal)
function initializePaymentAlerts() {
    updatePaymentAlerts();
    setInterval(updatePaymentAlerts, 5 * 60 * 1000); // تحديث كل 5 دقائق
}

// إضافة إشعار جديد
function addNotification(customerId, customerName, type, title, message) {
    const notification = {
        id: generateId(),
        customerId: customerId,
        customerName: customerName,
        type: type, // 'danger' أو 'warning'
        title: title,
        message: message,
        timestamp: new Date().toLocaleTimeString('ar-SA'),
        read: false
    };
    
    notifications.unshift(notification); // إضافة في البداية
    
    // الاحتفاظ بـ 50 إشعار كحد أقصى
    if (notifications.length > 50) {
        notifications.pop();
    }
    
    updateNotificationsBadge();
    renderNotifications();
}

// تحديث عدد الإشعارات
function updateNotificationsBadge() {
    const badge = document.getElementById('notificationBadge');
    const unreadCount = notifications.filter(n => !n.read).length;
    
    if (unreadCount > 0) {
        badge.textContent = unreadCount > 99 ? '99+' : unreadCount;
        badge.classList.remove('hidden');
    } else {
        badge.classList.add('hidden');
    }
}

// عرض الإشعارات في القائمة المنسدلة
function renderNotifications() {
    const notificationsList = document.getElementById('notificationsList');
    
    if (notifications.length === 0) {
        notificationsList.innerHTML = '<p class="no-notifications">لا توجد إشعارات حالياً</p>';
        return;
    }
    
    let html = '';
    notifications.forEach(notification => {
        html += `
            <div class="notification-item ${notification.type}" onclick="goToCustomer('${notification.customerId}')">
                <div class="notification-icon">
                    <i class="fas fa-bell"></i>
                </div>
                <div class="notification-content">
                    <strong>${notification.title}</strong>
                    <p>${notification.message}</p>
                    <small>${notification.timestamp}</small>
                </div>
            </div>
        `;
    });
    
    notificationsList.innerHTML = html;
}

// الذهاب إلى بطاقة العميل
function goToCustomer(customerId) {
    closeNotificationsDropdown();
    viewCustomerDetails(customerId);
    
    // تحديد الإشعار كمقروء
    const notification = notifications.find(n => n.customerId === customerId);
    if (notification) {
        notification.read = true;
        updateNotificationsBadge();
        renderNotifications();
    }
}

// فتح نموذج التقارير
function openReportsModal() {
    document.getElementById('reportsModal').style.display = 'flex';
    generateCharts();
    generateDetailedReport();
    generateSummaryReport();
}

// إغلاق نموذج التقارير
function closeReportsModal() {
    document.getElementById('reportsModal').style.display = 'none';
}

// التبديل بين التبويبات
function switchTab(tabName) {
    // إخفاء جميع المحتويات
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => content.classList.remove('active'));
    
    // إزالة الـ active من جميع الأزرار
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    // إظهار المحتوى المختار
    document.getElementById(tabName + '-tab').classList.add('active');
    
    // تفعيل الزر المختار
    event.target.classList.add('active');
}

// توليد الرسوم البيانية
function generateCharts() {
    // حساب الإحصائيات
    const totalCustomers = customers.length;
    const individuals = customers.filter(c => c.status === 'فرد').length;
    const companies = customers.filter(c => c.status === 'شركة').length;
    
    const today = new Date();
    const activeContracts = customers.filter(c => {
        if (!c.contractEnd) return true;
        return new Date(c.contractEnd) > today;
    }).length;
    
    const expiredContracts = customers.filter(c => {
        if (!c.contractEnd) return false;
        return new Date(c.contractEnd) < today;
    }).length;
    
    const expiringContracts = customers.filter(c => {
        if (!c.contractEnd) return false;
        const endDate = new Date(c.contractEnd);
        const thirtyDaysFromNow = new Date();
        thirtyDaysFromNow.setDate(today.getDate() + 30);
        return endDate > today && endDate < thirtyDaysFromNow;
    }).length;
    
    // الرسم البياني الأول: توزيع العملاء
    destroyChart('customersChart');
    const ctx1 = document.getElementById('customersChart').getContext('2d');
    chartsInstances.customersChart = new Chart(ctx1, {
        type: 'doughnut',
        data: {
            labels: ['أفراد', 'شركات'],
            datasets: [{
                data: [individuals, companies],
                backgroundColor: ['#3498db', '#27ae60'],
                borderColor: ['#2980b9', '#229954'],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
    
    // الرسم البياني الثاني: حالة العقود
    destroyChart('contractsChart');
    const ctx2 = document.getElementById('contractsChart').getContext('2d');
    chartsInstances.contractsChart = new Chart(ctx2, {
        type: 'pie',
        data: {
            labels: ['نشطة', 'منتهية', 'قريبة الانتهاء'],
            datasets: [{
                data: [activeContracts, expiredContracts, expiringContracts],
                backgroundColor: ['#27ae60', '#e74c3c', '#f39c12'],
                borderColor: ['#229954', '#c0392b', '#e67e22'],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
    
    // الرسم البياني الثالث: العملاء حسب النوع
    destroyChart('typesChart');
    const ctx3 = document.getElementById('typesChart').getContext('2d');
    chartsInstances.typesChart = new Chart(ctx3, {
        type: 'bar',
        data: {
            labels: ['أفراد', 'شركات'],
            datasets: [{
                label: 'عدد العملاء',
                data: [individuals, companies],
                backgroundColor: ['#3498db', '#27ae60'],
                borderColor: ['#2980b9', '#229954'],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            indexAxis: 'y',
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    beginAtZero: true
                }
            }
        }
    });
    
    // الرسم البياني الرابع: توزيع العقود
    destroyChart('statusChart');
    const ctx4 = document.getElementById('statusChart').getContext('2d');
    chartsInstances.statusChart = new Chart(ctx4, {
        type: 'bar',
        data: {
            labels: ['نشطة', 'منتهية', 'قريبة الانتهاء'],
            datasets: [{
                label: 'عدد العقود',
                data: [activeContracts, expiredContracts, expiringContracts],
                backgroundColor: ['#27ae60', '#e74c3c', '#f39c12'],
                borderColor: ['#229954', '#c0392b', '#e67e22'],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// حذف رسم بياني
function destroyChart(canvasId) {
    if (chartsInstances[canvasId]) {
        chartsInstances[canvasId].destroy();
    }
}

// توليد التقرير المفصل
function generateDetailedReport() {
    const totalCustomers = customers.length;
    const individuals = customers.filter(c => c.status === 'فرد').length;
    const companies = customers.filter(c => c.status === 'شركة').length;
    
    const today = new Date();
    const activeContracts = customers.filter(c => {
        if (!c.contractEnd) return true;
        return new Date(c.contractEnd) > today;
    }).length;
    
    const expiredContracts = customers.filter(c => {
        if (!c.contractEnd) return false;
        return new Date(c.contractEnd) < today;
    }).length;
    
    const expiringContracts = customers.filter(c => {
        if (!c.contractEnd) return false;
        const endDate = new Date(c.contractEnd);
        const thirtyDaysFromNow = new Date();
        thirtyDaysFromNow.setDate(today.getDate() + 30);
        return endDate > today && endDate < thirtyDaysFromNow;
    }).length;
    
    document.getElementById('reportTotalCustomers').textContent = totalCustomers;
    document.getElementById('reportIndividual').textContent = individuals;
    document.getElementById('reportCompany').textContent = companies;
    document.getElementById('reportActive').textContent = activeContracts;
    document.getElementById('reportExpired').textContent = expiredContracts;
    document.getElementById('reportExpiring').textContent = expiringContracts;
}

// توليد الملخص
function generateSummaryReport() {
    const totalCustomers = customers.length;
    const individuals = customers.filter(c => c.status === 'فرد').length;
    const companies = customers.filter(c => c.status === 'شركة').length;
    
    const today = new Date();
    const expiringContracts = customers.filter(c => {
        if (!c.contractEnd) return false;
        const endDate = new Date(c.contractEnd);
        const thirtyDaysFromNow = new Date();
        thirtyDaysFromNow.setDate(today.getDate() + 30);
        return endDate > today && endDate < thirtyDaysFromNow;
    }).length;
    
    const dateStr = today.toLocaleDateString('ar-SA');
    
    const summary = `
        <strong>تقرير إحصائي شامل</strong><br>
        التاريخ: ${dateStr}<br><br>
        
        <strong>ملخص البيانات:</strong><br>
        • إجمالي عدد العملاء: ${totalCustomers}<br>
        • عدد العملاء الأفراد: ${individuals}<br>
        • عدد العملاء الشركات: ${companies}<br>
        • نسبة الأفراد: ${totalCustomers > 0 ? ((individuals/totalCustomers)*100).toFixed(1) : 0}%<br>
        • نسبة الشركات: ${totalCustomers > 0 ? ((companies/totalCustomers)*100).toFixed(1) : 0}%<br><br>
        
        <strong>ملاحظات هامة:</strong><br>
        ${expiringContracts > 0 ? `• يوجد ${expiringContracts} عقد قريب من الانتهاء يتطلب متابعة فوراً<br>` : '• جميع العقود في وضع جيد<br>'}
        • تم إنشاء هذا التقرير بشكل تلقائي من النظام<br>
        • يمكنك تحميل التقرير بصيغة PDF للاحتفاظ بنسخة رسمية
    `;
    
    document.getElementById('summaryText').innerHTML = summary;
}

// طباعة التقرير
function printReport() {
    window.print();
}

// تحميل التقرير بصيغة PDF
function downloadReportAsPdf() {
    const element = document.getElementById('reportsModal').querySelector('.modal-content');
    const opt = {
        margin: 10,
        filename: `report_${new Date().toISOString().split('T')[0]}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
    };
    
    html2pdf().set(opt).from(element).save();
}

// ======================== نظام التنبيهات الذكية ========================

// التحقق من التنبيهات الذكية
function checkSmartAlerts() {
    const today = new Date();
    
    customers.forEach(customer => {
        if (!customer.contractEnd) return;
        
        const endDate = new Date(customer.contractEnd);
        const daysLeft = Math.ceil((endDate - today) / (1000 * 60 * 60 * 24));
        
        // تنبيه: عقد منتهي
        if (daysLeft < 0) {
            addNotification(
                customer.id,
                customer.name,
                'danger',
                '🔴 عقد منتهي',
                `عقد ${customer.name} انتهى منذ ${Math.abs(daysLeft)} أيام`
            );
        }
        // تنبيه: عقد قريب من الانتهاء (1-7 أيام)
        else if (daysLeft >= 1 && daysLeft <= 7) {
            addNotification(
                customer.id,
                customer.name,
                'danger',
                '⏰ عقد قريب من الانتهاء',
                `عقد ${customer.name} ينتهي خلال ${daysLeft} أيام فقط`
            );
        }
        // تنبيه: عقد قريب الانتهاء (8-30 يوم)
        else if (daysLeft > 7 && daysLeft <= 30) {
            addNotification(
                customer.id,
                customer.name,
                'warning',
                '⏳ عقد قريب الانتهاء',
                `عقد ${customer.name} ينتهي خلال ${daysLeft} يوم`
            );
        }
    });
    
    // تنبيهات مواعيد السداد
    customers.forEach(customer => {
        if (!customer.renewalDate) return;
        
        const renewalDate = new Date(customer.renewalDate);
        const daysLeft = Math.ceil((renewalDate - today) / (1000 * 60 * 60 * 24));
        
        // تنبيه: موعد السداد انقضى
        if (daysLeft < 0) {
            addNotification(
                customer.id,
                customer.name,
                'danger',
                '🔴 موعد السداد انقضى',
                `موعد سداد ${customer.name} انقضى منذ ${Math.abs(daysLeft)} أيام`
            );
        }
        // تنبيه: موعد السداد قريب جداً (1-3 أيام)
        else if (daysLeft >= 1 && daysLeft <= 3) {
            addNotification(
                customer.id,
                customer.name,
                'danger',
                '🚨 موعد السداد قريب جداً',
                `موعد سداد ${customer.name} خلال ${daysLeft} أيام فقط`
            );
        }
        // تنبيه: موعد السداد قريب (4-7 أيام)
        else if (daysLeft > 3 && daysLeft <= 7) {
            addNotification(
                customer.id,
                customer.name,
                'danger',
                '⏰ موعد السداد قريب',
                `موعد سداد ${customer.name} خلال ${daysLeft} أيام`
            );
        }
        // تنبيه: موعد السداد قادم (8-30 يوم)
        else if (daysLeft > 7 && daysLeft <= 30) {
            addNotification(
                customer.id,
                customer.name,
                'warning',
                '📅 موعد سداد قادم',
                `موعد سداد ${customer.name} خلال ${daysLeft} يوم`
            );
        }
    });
}

// عرض تنبيه ذكي
function showSmartAlert(alert) {
    const alertHtml = `
        <div class="alert-notification ${alert.type}">
            <i class="fas fa-bell"></i>
            <div class="alert-content">
                <p><strong>${alert.title}</strong></p>
                <p>${alert.message}</p>
            </div>
        </div>
    `;
    
    const alertContainer = document.createElement('div');
    alertContainer.innerHTML = alertHtml;
    document.body.appendChild(alertContainer.firstElementChild);
    
    // إزالة التنبيه بعد 6 ثوان
    setTimeout(() => {
        const notification = document.querySelector('.alert-notification');
        if (notification) {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }
    }, 6000);
}