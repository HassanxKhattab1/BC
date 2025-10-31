// =====================================================
// منصة توثيق الشهادات - ملف JavaScript الرئيسي
// =====================================================

// =====================================================
// وظائف عامة (General Functions)
// =====================================================

/**
 * عرض رسالة نجاح
 */
function showSuccessMessage(message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success';
    alertDiv.innerHTML = `<strong>✓ نجاح:</strong> ${message}`;
    alertDiv.style.position = 'fixed';
    alertDiv.style.top = '20px';
    alertDiv.style.right = '20px';
    alertDiv.style.zIndex = '9999';
    alertDiv.style.maxWidth = '400px';
    document.body.appendChild(alertDiv);

    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

/**
 * عرض رسالة خطأ
 */
function showErrorMessage(message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-danger';
    alertDiv.innerHTML = `<strong>✗ خطأ:</strong> ${message}`;
    alertDiv.style.position = 'fixed';
    alertDiv.style.top = '20px';
    alertDiv.style.right = '20px';
    alertDiv.style.zIndex = '9999';
    alertDiv.style.maxWidth = '400px';
    document.body.appendChild(alertDiv);

    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

/**
 * عرض رسالة تحذير
 */
function showWarningMessage(message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-warning';
    alertDiv.innerHTML = `<strong>⚠ تحذير:</strong> ${message}`;
    alertDiv.style.position = 'fixed';
    alertDiv.style.top = '20px';
    alertDiv.style.right = '20px';
    alertDiv.style.zIndex = '9999';
    alertDiv.style.maxWidth = '400px';
    document.body.appendChild(alertDiv);

    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// =====================================================
// وظائف التحقق من الصحة (Validation Functions)
// =====================================================

/**
 * التحقق من صحة البريد الإلكتروني
 */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * التحقق من قوة كلمة المرور
 */
function validatePassword(password) {
    // يجب أن تحتوي على 8 أحرف على الأقل وتشمل أحرف وأرقام
    const passwordRegex = /^(?=.*[a-zA-Z])(?=.*\d).{8,}$/;
    return passwordRegex.test(password);
}

/**
 * التحقق من صحة رقم الهاتف
 */
function validatePhone(phone) {
    const phoneRegex = /^(\+966|0)[0-9]{9}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// =====================================================
// وظائف التخزين المحلي (Local Storage Functions)
// =====================================================

/**
 * حفظ البيانات في localStorage
 */
function saveToLocalStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error('خطأ في حفظ البيانات:', error);
        return false;
    }
}

/**
 * استرجاع البيانات من localStorage
 */
function getFromLocalStorage(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('خطأ في استرجاع البيانات:', error);
        return null;
    }
}

/**
 * حذف البيانات من localStorage
 */
function removeFromLocalStorage(key) {
    try {
        localStorage.removeItem(key);
        return true;
    } catch (error) {
        console.error('خطأ في حذف البيانات:', error);
        return false;
    }
}

// =====================================================
// وظائف المستخدم (User Functions)
// =====================================================

/**
 * التحقق من تسجيل المستخدم
 */
function isUserLoggedIn() {
    return getFromLocalStorage('userLogin') !== null;
}

/**
 * الحصول على بيانات المستخدم
 */
function getCurrentUser() {
    return getFromLocalStorage('userLogin');
}

/**
 * تسجيل خروج المستخدم
 */
function logoutUser() {
    removeFromLocalStorage('userLogin');
    removeFromLocalStorage('walletConnection');
    window.location.href = 'login.html';
}

// =====================================================
// وظائف المحفظة الرقمية (Wallet Functions)
// =====================================================

/**
 * التحقق من ربط المحفظة
 */
function isWalletConnected() {
    return getFromLocalStorage('walletConnection') !== null;
}

/**
 * الحصول على عنوان المحفظة
 */
function getWalletAddress() {
    const wallet = getFromLocalStorage('walletConnection');
    return wallet ? wallet.walletAddress : null;
}

/**
 * ربط المحفظة (محاكاة)
 */
function connectWallet(walletType) {
    const walletData = {
        walletType: walletType,
        walletAddress: '0x' + Math.random().toString(16).substr(2, 40),
        connectedTime: new Date().toISOString(),
        network: 'Ethereum'
    };

    if (saveToLocalStorage('walletConnection', walletData)) {
        showSuccessMessage('تم ربط المحفظة بنجاح!');
        return true;
    } else {
        showErrorMessage('فشل ربط المحفظة');
        return false;
    }
}

// =====================================================
// وظائف الشهادات (Certificate Functions)
// =====================================================

/**
 * الحصول على جميع الشهادات
 */
function getAllCertificates() {
    return getFromLocalStorage('certificates') || [];
}

/**
 * إضافة شهادة جديدة
 */
function addCertificate(certificateData) {
    const certificates = getAllCertificates();
    certificateData.id = Date.now();
    certificateData.createdAt = new Date().toISOString();
    certificateData.status = 'pending';
    
    certificates.push(certificateData);
    
    if (saveToLocalStorage('certificates', certificates)) {
        showSuccessMessage('تم إضافة الشهادة بنجاح!');
        return certificateData;
    } else {
        showErrorMessage('فشل إضافة الشهادة');
        return null;
    }
}

/**
 * حذف شهادة
 */
function deleteCertificate(certificateId) {
    const certificates = getAllCertificates();
    const filteredCerts = certificates.filter(cert => cert.id !== certificateId);
    
    if (saveToLocalStorage('certificates', filteredCerts)) {
        showSuccessMessage('تم حذف الشهادة بنجاح!');
        return true;
    } else {
        showErrorMessage('فشل حذف الشهادة');
        return false;
    }
}

/**
 * تحديث حالة الشهادة
 */
function updateCertificateStatus(certificateId, newStatus) {
    const certificates = getAllCertificates();
    const certificate = certificates.find(cert => cert.id === certificateId);
    
    if (certificate) {
        certificate.status = newStatus;
        certificate.updatedAt = new Date().toISOString();
        
        if (saveToLocalStorage('certificates', certificates)) {
            showSuccessMessage('تم تحديث حالة الشهادة!');
            return true;
        }
    }
    
    showErrorMessage('فشل تحديث حالة الشهادة');
    return false;
}

// =====================================================
// وظائف التاريخ (Date Functions)
// =====================================================

/**
 * تنسيق التاريخ بصيغة عربية
 */
function formatDateArabic(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('ar-SA', options);
}

/**
 * الحصول على الفرق بين تاريخين بالأيام
 */
function getDaysDifference(date1, date2) {
    const d1 = new Date(date1);
    const d2 = new Date(date2);
    const diffTime = Math.abs(d2 - d1);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
}

// =====================================================
// وظائف البحث والتصفية (Search & Filter Functions)
// =====================================================

/**
 * البحث عن شهادات
 */
function searchCertificates(searchTerm) {
    const certificates = getAllCertificates();
    const lowerSearchTerm = searchTerm.toLowerCase();
    
    return certificates.filter(cert => 
        cert.certName.toLowerCase().includes(lowerSearchTerm) ||
        cert.issuer.toLowerCase().includes(lowerSearchTerm) ||
        cert.specialization.toLowerCase().includes(lowerSearchTerm)
    );
}

/**
 * تصفية الشهادات حسب الحالة
 */
function filterCertificatesByStatus(status) {
    const certificates = getAllCertificates();
    return certificates.filter(cert => cert.status === status);
}

/**
 * تصفية الشهادات حسب الجهة المانحة
 */
function filterCertificatesByIssuer(issuer) {
    const certificates = getAllCertificates();
    return certificates.filter(cert => cert.issuer === issuer);
}

// =====================================================
// وظائف الإحصائيات (Statistics Functions)
// =====================================================

/**
 * الحصول على إحصائيات الشهادات
 */
function getCertificateStats() {
    const certificates = getAllCertificates();
    
    return {
        total: certificates.length,
        verified: certificates.filter(c => c.status === 'verified').length,
        pending: certificates.filter(c => c.status === 'pending').length,
        rejected: certificates.filter(c => c.status === 'rejected').length
    };
}

/**
 * الحصول على نسبة الشهادات الموثقة
 */
function getVerificationPercentage() {
    const stats = getCertificateStats();
    if (stats.total === 0) return 0;
    return Math.round((stats.verified / stats.total) * 100);
}

// =====================================================
// وظائف الأمان (Security Functions)
// =====================================================

/**
 * تشفير بسيط (للتطوير فقط)
 */
function simpleEncrypt(text) {
    return btoa(text);
}

/**
 * فك تشفير بسيط (للتطوير فقط)
 */
function simpleDecrypt(encryptedText) {
    try {
        return atob(encryptedText);
    } catch (error) {
        return null;
    }
}

// =====================================================
// وظائف التنسيق (Formatting Functions)
// =====================================================

/**
 * تنسيق حجم الملف
 */
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

/**
 * تنسيق عنوان المحفظة
 */
function formatWalletAddress(address) {
    if (!address || address.length < 10) return address;
    return address.substring(0, 6) + '...' + address.substring(address.length - 4);
}

// =====================================================
// وظائف التنبيهات (Notification Functions)
// =====================================================

/**
 * إرسال إشعار
 */
function sendNotification(title, options = {}) {
    if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(title, options);
    }
}

/**
 * طلب إذن الإشعارات
 */
function requestNotificationPermission() {
    if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission();
    }
}

// =====================================================
// وظائف API (API Functions)
// =====================================================

/**
 * محاكاة استدعاء API
 */
async function mockApiCall(endpoint, method = 'GET', data = null) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({
                status: 200,
                message: 'تم بنجاح',
                data: data
            });
        }, 1000);
    });
}

/**
 * التحقق من شهادة على البلوك تشين (محاكاة)
 */
async function verifyCertificateOnBlockchain(certificateHash) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({
                isValid: true,
                issuer: 'جامعة الملك سعود',
                verificationDate: new Date().toISOString(),
                blockNumber: Math.floor(Math.random() * 1000000)
            });
        }, 2000);
    });
}

// =====================================================
// وظائف التهيئة (Initialization Functions)
// =====================================================

/**
 * تهيئة التطبيق
 */
function initializeApp() {
    // طلب إذن الإشعارات
    requestNotificationPermission();
    
    // التحقق من تسجيل المستخدم
    if (isUserLoggedIn()) {
        console.log('المستخدم مسجل دخول');
    }
    
    // التحقق من ربط المحفظة
    if (isWalletConnected()) {
        console.log('المحفظة مربوطة:', getWalletAddress());
    }
}

// =====================================================
// معالجات الأحداث (Event Handlers)
// =====================================================

// تهيئة التطبيق عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// التعامل مع إغلاق الصفحة
window.addEventListener('beforeunload', function(e) {
    // حفظ البيانات قبل الإغلاق
    // يمكن إضافة منطق إضافي هنا
});

// =====================================================
// وظائف مساعدة إضافية (Helper Functions)
// =====================================================

/**
 * تأخير التنفيذ (Delay)
 */
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * نسخ النص إلى الحافظة
 */
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showSuccessMessage('تم النسخ إلى الحافظة!');
    }).catch(err => {
        showErrorMessage('فشل النسخ إلى الحافظة');
    });
}

/**
 * طباعة الصفحة
 */
function printPage() {
    window.print();
}

/**
 * تحميل ملف
 */
function downloadFile(filename, content) {
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', filename);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}

// =====================================================
// تصدير الوظائف (للاستخدام الخارجي)
// =====================================================

// يمكن إضافة وظائف إضافية حسب الحاجة
console.log('✓ تم تحميل ملف JavaScript الرئيسي بنجاح');
