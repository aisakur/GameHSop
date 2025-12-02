@extends('layouts.app')

@section('content')
<style>
    body {
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        background-color: #f4f4f4;
    }
    

    .product-card {
        transition: 0.3s;
        background: #ffffff;
        border-radius: 1rem;
    }
    .product-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
    }
    .btn-dark-custom {
        background-color: #333;
        color: white;
        border: none;
    }
    .btn-dark-custom:hover {
        background-color: #111;
    }
</style>


<!-- HEADER -->
<div class="text-center mb-4">
    <h2 class="fw-bold display-6" style="color: #333;">🛒 Produk Tersedia</h2>
    <p class="text-muted">Temukan produk terbaik sesuai kebutuhan Anda..</p>
</div>

<!-- FILTER -->
<div class="container mb-4 d-flex justify-content-between flex-wrap gap-3">
    <div class="dropdown">
        <button class="btn btn-outline-dark dropdown-toggle" data-bs-toggle="dropdown">
            <i class="fa fa-tags me-1"></i> Kategori
        </button>
        <ul class="dropdown-menu">
            @foreach($kategoris as $kategori)
                <li><a class="dropdown-item" href="{{ route('produk.index', ['kategori_id' => $kategori->id]) }}">{{ $kategori->nama }}</a></li>
            @endforeach
        </ul>
    </div>
</div>

<!-- PRODUK GRID -->
<div class="container">
    <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4">
        @foreach($produks as $produk)
        <div class="col">
            <div class="card product-card h-100">
                <img src="{{ $produk->foto ? asset('storage/' . $produk->foto) : 'https://via.placeholder.com/300x200?text=No+Image' }}"
                     class="card-img-top rounded-top"
                     style="object-fit: cover; height: 200px;"
                     alt="{{ $produk->nama }}">
                <div class="card-body d-flex flex-column">
                    <h5 class="fw-semibold text-dark text-truncate">{{ $produk->nama }}</h5>
                    <small class="text-muted mb-1">Kode: {{ $produk->kode_produk }}</small>
                    <div class="fw-bold text-black-50 mb-2">Rp {{ number_format($produk->harga, 0, ',', '.') }}</div>

                    <!-- Tombol Detail -->
                    <button type="button" class="btn btn-sm btn-outline-dark mb-2" data-bs-toggle="modal" data-bs-target="#modalDeskripsi-{{ $produk->id }}">
                        <i class="fa fa-info-circle me-1"></i> Detail
                    </button>

                    <!-- Tombol Mainkan (Modal Iframe) -->
                    @if($produk->zip_file)
                        <button type="button" class="btn btn-dark-custom btn-sm mt-auto" data-bs-toggle="modal" data-bs-target="#modalGame-{{ $produk->id }}">
                            <i class="fa fa-play me-1"></i> Mainkan
                        </button>
                    @endif
                </div>
                <div class="card-footer bg-white border-0 d-flex gap-2">
                    <form action="{{ route('keranjang.add') }}" method="POST" class="w-100">
                        @csrf
                        <input type="hidden" name="produk_id" value="{{ $produk->id }}">
                        <button type="submit" class="btn btn-outline-secondary btn-sm w-100">
                            <i class="fa fa-cart-plus me-1"></i> Keranjang
                        </button>
                    </form>
                    <a href="{{ route('produk.beli', $produk->id) }}" class="btn btn-secondary btn-sm w-100">
                        <i class="fa fa-credit-card me-1"></i> Beli
                    </a>
                </div>
            </div>
        </div>

        <!-- MODAL DESKRIPSI -->
        <div class="modal fade" id="modalDeskripsi-{{ $produk->id }}" tabindex="-1" aria-labelledby="modalLabel-{{ $produk->id }}" aria-hidden="true">
            <div class="modal-dialog modal-dialog-scrollable">
                <div class="modal-content rounded-4">
                    <div class="modal-header bg-dark text-white">
                        <h5 class="modal-title" id="modalLabel-{{ $produk->id }}">{{ $produk->nama }}</h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <img src="{{ $produk->foto ? asset('storage/' . $produk->foto) : 'https://via.placeholder.com/300x200?text=No+Image' }}"
                             class="img-fluid rounded mb-3" alt="">
                        <p class="text-muted small">Kode Produk: {{ $produk->kode_produk }}</p>
                        <p>{{ $produk->deskripsi }}</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL GAME -->
        @if($produk->zip_file)
        <div class="modal fade" id="modalGame-{{ $produk->id }}" tabindex="-1" aria-labelledby="modalGameLabel-{{ $produk->id }}" aria-hidden="true">
            <div class="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
                <div class="modal-content rounded-4">
                    <div class="modal-header bg-dark text-white">
                        <h5 class="modal-title" id="modalGameLabel-{{ $produk->id }}">{{ $produk->nama }} - Game</h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-0" style="height: 600px;">
                        <iframe src="{{ url('games/' . $produk->id . '/index.html') }}"
                                style="width: 100%; height: 100%; border: none;"
                                allowfullscreen
                                loading="lazy">
                        </iframe>
                    </div>
                </div>
            </div>
        </div>
        @endif
        @endforeach
    </div>
</div>
@endsection
