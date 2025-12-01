
// src/components/Register.js
import  { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Register.css';

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const navigate = useNavigate();

  // التعامل مع تغيير المدخلات
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // مسح الخطأ عند البدء بالكتابة
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }

    // تحقق من قوة كلمة المرور
    if (name === 'password') {
      checkPasswordStrength(value);
    }

    // تحقق من تطابق كلمات المرور
    if (name === 'confirmPassword' || name === 'password') {
      if (formData.password && formData.confirmPassword) {
        if (formData.password !== formData.confirmPassword) {
          setErrors(prev => ({ ...prev, confirmPassword: 'كلمات المرور غير متطابقة' }));
        } else {
          setErrors(prev => ({ ...prev, confirmPassword: '' }));
        }
      }
    }
  };

  // التحقق من قوة كلمة المرور
  const checkPasswordStrength = (password) => {
    const strongRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])(?=.{8,})/;
    const mediumRegex = /^(((?=.*[a-z])(?=.*[A-Z]))|((?=.*[a-z])(?=.*[0-9]))|((?=.*[A-Z])(?=.*[0-9])))(?=.{6,})/;

    if (strongRegex.test(password)) {
      setPasswordStrength('قوية');
    } else if (mediumRegex.test(password)) {
      setPasswordStrength('متوسطة');
    } else {
      setPasswordStrength('ضعيفة');
    }
  };

  // التحقق من صحة النموذج
  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'الاسم الأول مطلوب';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'اسم العائلة مطلوب';
    }

    if (!formData.email) {
      newErrors.email = 'البريد الإلكتروني مطلوب';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'البريد الإلكتروني غير صالح';
    }

    if (!formData.password) {
      newErrors.password = 'كلمة المرور مطلوبة';
    } else if (formData.password.length < 6) {
      newErrors.password = 'كلمة المرور يجب أن تكون 6 أحرف على الأقل';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'تأكيد كلمة المرور مطلوب';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'كلمات المرور غير متطابقة';
    }


    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // معالجة إرسال النموذج
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      // محاكاة طلب API للتسجيل
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // هنا نضع منطق التسجيل الحقيقي
      console.log('بيانات التسجيل:', formData);
      
      // حفظ بيانات المستخدم
      const userData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
      };
      
      localStorage.setItem('userData', JSON.stringify(userData));
      
      // عرض رسالة نجاح
      alert('تم إنشاء الحساب بنجاح! يرجى تسجيل الدخول.');
      
      // التوجيه إلى صفحة Login
      navigate('/login');
      
    } catch (error) {
      setErrors({ submit: 'فشل في إنشاء الحساب. حاول مرة أخرى.' });
    } finally {
      setIsLoading(false);
    }
  };

  // تعبئة البيانات للتجربة
  const fillSampleData = () => {
    setFormData({
      firstName: 'عبد الرحمن',
      lastName: 'الملاح',
      email: 'abd.alrhman@example.com',
      password: 'Password123!',
      confirmPassword: 'Password123!',
    });
    setPasswordStrength('قوية');
  };

  const getPasswordStrengthColor = () => {
    switch (passwordStrength) {
      case 'قوية': return '#28a745';
      case 'متوسطة': return '#ffc107';
      case 'ضعيفة': return '#dc3545';
      default: return '#6c757d';
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <div className="register-header">
          <h2>إنشاء حساب جديد</h2>
          <p>أنشئ حسابك للبدء في استخدام التطبيق</p>
        </div>

        <form onSubmit={handleSubmit} className="register-form">
          {errors.submit && (
            <div className="error-message submit-error">
              {errors.submit}
            </div>
          )}

          <div className="name-row">
            <div className="form-group">
              <label htmlFor="firstName">الاسم الأول</label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className={errors.firstName ? 'error' : ''}
                placeholder="ادخل اسمك الأول"
              />
              {errors.firstName && <span className="error-text">{errors.firstName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="lastName">اسم العائلة</label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className={errors.lastName ? 'error' : ''}
                placeholder="ادخل اسم العائلة"
              />
              {errors.lastName && <span className="error-text">{errors.lastName}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="email">البريد الإلكتروني</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'error' : ''}
              placeholder="ادخل بريدك الإلكتروني"
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="password">كلمة المرور</label>
            <div className="password-input-container">
               <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={errors.password ? 'error' : ''}
                placeholder="ادخل كلمة المرور"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'إخفاء' : 'إظهار'}
              </button>
            </div>
            {formData.password && (
              <div className="password-strength">
                <span>قوة كلمة المرور: </span>
                <span style={{ color: getPasswordStrengthColor() }}>
                  {passwordStrength}
                </span>
              </div>
            )}
            {errors.password && <span className="error-text">{errors.password}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">تأكيد كلمة المرور</label>
            <div className="password-input-container">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={errors.confirmPassword ? 'error' : ''}
                placeholder="اعد كتابة كلمة المرور"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? 'إخفاء' : 'إظهار'}
              </button>
            </div>
            {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
          </div>

          
          <button 
            type="submit" 
            className="register-btn"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="spinner"></span>
                جاري إنشاء الحساب...
              </>
            ) : (
              'إنشاء الحساب'
            )}
          </button>

          <div className="divider">
            <span>أو</span>
          </div>

          <button 
            type="button" 
            className="sample-data-btn"
            onClick={fillSampleData}
          >
            تعبئة بيانات تجريبية
          </button>
        </form>

        <div className="register-footer">
          <p>
            لديك حساب بالفعل؟ 
            <Link to="/login" className="login-link"> تسجيل الدخول</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;