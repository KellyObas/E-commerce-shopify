import { signIn, signUp, getCurrentProfile } from './lib/auth';

async function checkIfLoggedIn() {
  try {
    const profile = await getCurrentProfile();
    if (profile) {
      if (profile.is_admin) {
        window.location.href = '/admin.html';
      } else {
        window.location.href = '/index.html';
      }
    }
  } catch (error) {
    console.log('Not logged in');
  }
}

function showError(message: string, formType: 'login' | 'register') {
  const formId = formType === 'login' ? 'loginForm' : 'registerForm';
  const form = document.getElementById(formId);

  let errorDiv = form?.querySelector('.error-message') as HTMLElement;
  if (!errorDiv) {
    errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.cssText = 'background: #fee2e2; color: #991b1b; padding: 12px; border-radius: 8px; margin-bottom: 16px;';
    form?.insertBefore(errorDiv, form.firstChild);
  }

  errorDiv.textContent = message;

  setTimeout(() => {
    errorDiv.remove();
  }, 5000);
}

function showSuccess(message: string, formType: 'login' | 'register') {
  const formId = formType === 'login' ? 'loginForm' : 'registerForm';
  const form = document.getElementById(formId);

  const successDiv = document.createElement('div');
  successDiv.className = 'success-message';
  successDiv.style.cssText = 'background: #d1fae5; color: #065f46; padding: 12px; border-radius: 8px; margin-bottom: 16px;';
  successDiv.textContent = message;

  form?.insertBefore(successDiv, form.firstChild);
}

document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = (document.getElementById('loginEmail') as HTMLInputElement).value;
  const password = (document.getElementById('loginPassword') as HTMLInputElement).value;
  const submitBtn = (e.target as HTMLFormElement).querySelector('button[type="submit"]') as HTMLButtonElement;

  submitBtn.disabled = true;
  submitBtn.textContent = 'Logging in...';

  try {
    await signIn(email, password);
    showSuccess('Login successful! Redirecting...', 'login');

    setTimeout(async () => {
      const profile = await getCurrentProfile();
      if (profile?.is_admin) {
        window.location.href = '/admin.html';
      } else {
        window.location.href = '/index.html';
      }
    }, 1000);
  } catch (error: any) {
    console.error('Login error:', error);
    showError(error.message || 'Invalid email or password', 'login');
    submitBtn.disabled = false;
    submitBtn.textContent = 'Login';
  }
});

document.getElementById('registerForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = (document.getElementById('registerName') as HTMLInputElement).value;
  const email = (document.getElementById('registerEmail') as HTMLInputElement).value;
  const password = (document.getElementById('registerPassword') as HTMLInputElement).value;
  const confirmPassword = (document.getElementById('confirmPassword') as HTMLInputElement).value;
  const submitBtn = (e.target as HTMLFormElement).querySelector('button[type="submit"]') as HTMLButtonElement;

  if (password !== confirmPassword) {
    showError('Passwords do not match', 'register');
    return;
  }

  if (password.length < 6) {
    showError('Password must be at least 6 characters long', 'register');
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = 'Creating account...';

  try {
    await signUp(email, password, name);
    showSuccess('Account created successfully! Redirecting...', 'register');

    setTimeout(() => {
      window.location.href = '/index.html';
    }, 1500);
  } catch (error: any) {
    console.error('Registration error:', error);
    showError(error.message || 'Failed to create account. Email may already be in use.', 'register');
    submitBtn.disabled = false;
    submitBtn.textContent = 'Create Account';
  }
});

checkIfLoggedIn();
