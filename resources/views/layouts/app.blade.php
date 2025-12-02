<!doctype html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <!-- CSRF Token -->
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <title>{{ config('app.name', 'Laravel') }}</title>

    <!-- Fonts -->
    <link rel="dns-prefetch" href="//fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=Nunito" rel="stylesheet">

    <!-- Font Awesome -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />

    <!-- Scripts -->
    @vite(['resources/sass/app.scss', 'resources/js/app.js'])

    <!-- Custom Style -->
    <style>
        .btn-custom {
            border-radius: 0.5rem;
        }
        .btn-custom:hover {
            opacity: 0.85;
        }
        .navbar-brand {
            font-weight: bold;
            color: #5e3c2c !important;
        }
        .navbar {
            background-color: #f8f4f0;
        }
        .nav-link, .dropdown-item {
            color: #5e3c2c !important;
        }
        .dropdown-menu {
            border-radius: 0.5rem;
        }
    </style>
</head>
<body style="background-color: #f0eae3;">
    <div id="app">
        <nav class="navbar navbar-expand-md shadow-sm">
            <div class="container">
                <a class="navbar-brand" href="{{ url('/') }}">
                    {{ config('app.name', 'Laravel') }}
                </a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                        data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                        aria-expanded="false" aria-label="{{ __('Toggle navigation') }}">
                    <span class="navbar-toggler-icon"></span>
                </button>

                <div class="collapse navbar-collapse" id="navbarSupportedContent">
                    <!-- Left Side -->
                    <ul class="navbar-nav me-auto"></ul>

                    <!-- Right Side -->
                    <ul class="navbar-nav ms-auto align-items-center gap-2">
                        @auth
                            @if(Auth::user()->role === 'user')
                                <!-- Tombol Produk -->
                                <li class="nav-item">
                                    <a href="{{ route('produk.index') }}" class="btn btn-outline-secondary btn-sm btn-custom">
                                        <i class="fa fa-store me-1"></i> Produk
                                    </a>
                                </li>

                                <!-- Tombol Keranjang -->
                                <li class="nav-item">
                                    <a href="{{ route('keranjang.index') }}" class="btn btn-outline-secondary btn-sm btn-custom position-relative">
                                        <i class="fa fa-shopping-cart me-1"></i> Keranjang
                                        @if(isset($keranjangCount) && $keranjangCount > 0)
                                            <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                                {{ $keranjangCount }}
                                            </span>
                                        @endif
                                    </a>
                                </li>

                                <!-- Tombol Transaksi -->
                                <li class="nav-item">
                                    <a href="{{ route('transaksi.transaksi') }}" class="btn btn-outline-secondary btn-sm btn-custom">
                                        <i class="fa fa-box me-1"></i> Transaksi
                                    </a>
                                </li>
                            @endif

                            <!-- Dropdown User/Admin -->
                            <li class="nav-item dropdown">
                                <a id="navbarDropdown" class="nav-link dropdown-toggle" href="#" role="button"
                                   data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false" v-pre>
                                    {{ Auth::user()->name }}
                                </a>
                                <div class="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdown">
                                    <a class="dropdown-item" href="{{ route('logout') }}"
                                       onclick="event.preventDefault(); document.getElementById('logout-form').submit();">
                                        {{ __('Logout') }}
                                    </a>
                                    <form id="logout-form" action="{{ route('logout') }}" method="POST" class="d-none">
                                        @csrf
                                    </form>
                                </div>
                            </li>
                        @endauth

                        @guest
                            @if (Route::has('login'))
                                <li class="nav-item">
                                    <a class="nav-link" href="{{ route('login') }}">{{ __('Login') }}</a>
                                </li>
                            @endif
                            @if (Route::has('register'))
                                <li class="nav-item">
                                    <a class="nav-link" href="{{ route('register') }}">{{ __('Register') }}</a>
                                </li>
                            @endif
                        @endguest
                    </ul>
                </div>
            </div>
        </nav>

        <main class="py-4">
            @yield('content')
        </main>
    </div>
</body>
</html>
