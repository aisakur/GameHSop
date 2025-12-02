@extends('layouts.app')

@section('content')
<style>
    body {
        background: linear-gradient(135deg, #d3d3d3, #f5f5f5);
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }
    .login-wrapper {
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    .login-card {
        background: rgba(255, 255, 255, 0.9);
        padding: 2rem;
        border-radius: 1rem;
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
        width: 100%;
        max-width: 360px;
        transition: all 0.3s ease-in-out;
    }
    .login-card:hover {
        box-shadow: 0 12px 28px rgba(0, 0, 0, 0.15);
    }
    .login-card h3 {
        text-align: center;
        margin-bottom: 1.5rem;
        font-weight: 600;
        color: #222;
    }
    .form-control {
        background-color: #f4f4f4;
        border: 1px solid #ccc;
        border-radius: 0.5rem;
        font-size: 0.95rem;
    }
    .form-control:focus {
        border-color: #000;
        box-shadow: none;
        background-color: #fff;
    }
    .btn-login {
        background-color: #222;
        color: #fff;
        border-radius: 0.5rem;
        padding: 0.6rem;
        transition: 0.3s;
    }
    .btn-login:hover {
        background-color: #000;
    }
    .forgot-link {
        display: block;
        text-align: center;
        margin-top: 1rem;
        font-size: 0.9rem;
        color: #555;
        text-decoration: none;
    }
    .forgot-link:hover {
        color: #000;
    }
</style>

<div class="login-wrapper">
    <div class="login-card">
        <h3>Sign In to Your Account</h3>

        <form method="POST" action="{{ route('login') }}">
            @csrf

            <div class="mb-3">
                <label for="email" class="form-label">Email Address</label>
                <input id="email" type="email"
                    class="form-control @error('email') is-invalid @enderror"
                    name="email" value="{{ old('email') }}" required autofocus>
                @error('email')
                    <div class="invalid-feedback">{{ $message }}</div>
                @enderror
            </div>

            <div class="mb-3">
                <label for="password" class="form-label">Password</label>
                <input id="password" type="password"
                    class="form-control @error('password') is-invalid @enderror"
                    name="password" required>
                @error('password')
                    <div class="invalid-feedback">{{ $message }}</div>
                @enderror
            </div>

            <div class="mb-3 form-check">
                <input class="form-check-input" type="checkbox" name="remember" id="remember"
                    {{ old('remember') ? 'checked' : '' }}>
                <label class="form-check-label" for="remember">Remember Me</label>
            </div>

            <div class="d-grid">
                <button type="submit" class="btn btn-login">Login</button>
            </div>

            @if (Route::has('password.request'))
                <a href="{{ route('password.request') }}" class="forgot-link">
                    Forgot Your Password?
                </a>
            @endif
        </form>
    </div>
</div>
@endsection
