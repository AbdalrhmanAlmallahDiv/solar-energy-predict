import  { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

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
  };

  // التحقق من الصحة
  const validateForm = () => {
    const newErrors = {};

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

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // معالجة إرسال النموذج
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      // محاكاة طلب API
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // هنا نضع منطق تسجيل الدخول الحقيقي
      console.log('بيانات التسجيل:', formData);
      
      // حفظ حالة المستخدم (في حالة التطبيق الحقيقي نستخدم Context أو Redux)
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('userEmail', formData.email);
      
      // التوجيه إلى الصفحة الرئيسية
      navigate('/');
      
    } catch (error) {
      setErrors({ submit: 'فشل في تسجيل الدخول. حاول مرة أخرى.' });
    } finally {
      setIsLoading(false);
    }
  };

  // تسجيل الدخول كضيف
  const handleGuestLogin = () => {
    setFormData({
      email: 'guest@example.com',
      password: 'guest123',
      rememberMe: false
    });
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h2>تسجيل الدخول</h2>
          <p>مرحباً بعودتك! الرجاء إدخال بياناتك</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {errors.submit && (
            <div className="error-message submit-error">
              {errors.submit}
            </div>
          )}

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
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={errors.password ? 'error' : ''}
              placeholder="ادخل كلمة المرور"
            />
            {errors.password && <span className="error-text">{errors.password}</span>}
          </div>

          <div className="form-options">
            <label className="checkbox-label">
              <input type="checkbox"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
              />
              <span>تذكرني</span>
            </label>
            
            <Link to="/forgot-password" className="forgot-password">
              نسيت كلمة المرور؟
            </Link>
          </div>

          <button 
            type="submit" 
            className="login-btn"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="spinner"></span>
                جاري التسجيل...
              </>
            ) : (
              'تسجيل الدخول'
            )}
          </button>

          <div className="divider">
            <span>أو</span>
          </div>

          <button 
            type="button" 
            className="guest-btn"
            onClick={handleGuestLogin}
          >
            الدخول كضيف
          </button>
        </form>

        <div className="login-footer">
          <p>
            ليس لديك حساب؟ 
            <Link to="/register" className="register-link"> إنشاء حساب</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;