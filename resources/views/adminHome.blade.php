@extends('layouts.app')

@section('content')
<div class="container mt-5">
    <h4 class="mb-4 text-center fw-bold" style="color: #2c3e50;">📦 Data Barang</h4>

    <!-- Tombol & Form Pencarian -->
    <div class="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <!-- Tombol Aksi -->
        <div class="d-flex gap-2">
            <a href="{{ route('produk.create') }}" class="btn btn-sm rounded-pill px-3 shadow-sm" style="background-color: #27ae60; color: white;">
                <i class="bi bi-plus-lg"></i> Tambah
            </a>
            <a href="{{ route('kategori.index') }}" class="btn btn-sm rounded-pill px-3 shadow-sm" style="background-color: #2980b9; color: white;">
                <i class="bi bi-folder2-open"></i> Kategori
            </a>
            <a href="{{ route('transaksi.transaksiManager') }}" class="btn btn-sm rounded-pill px-3 shadow-sm" style="background-color: #16a085; color: white;">
                <i class="bi bi-receipt"></i> Transaksi
            </a>
        </div>

        <!-- Form Pencarian -->
        <form action="{{ route('produk.index') }}" method="GET" class="d-flex gap-2">
            <input type="text" name="search" class="form-control form-control-sm rounded-pill shadow-sm"
                placeholder="🔍 Cari produk..." value="{{ request('search') }}">
            <button type="submit" class="btn btn-sm btn-dark rounded-pill shadow-sm">
                Cari
            </button>
        </form>
    </div>

    <!-- Grid Produk -->
    <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        @forelse($produks as $produk)
        <div class="col">
            <div class="card h-100 border-0 shadow-sm rounded-4" style="background-color: #ffffff; transition: transform 0.3s;">
                <div class="img-wrapper overflow-hidden rounded-top-4" style="max-height: 200px;">
                    <img src="{{ $produk->foto ? asset('storage/' . $produk->foto) : 'https://i.imgur.com/Z2nJkwC.png' }}"
                        class="card-img-top object-fit-cover w-100 h-100" alt="Foto Produk">
                </div>
                <div class="card-body d-flex flex-column justify-content-between">
                    <div>
                        <h6 class="fw-semibold text-center mb-1" style="color: #2c3e50;">{{ $produk->nama }}</h6>
                        <p class="text-secondary text-center mb-1 small">Kode: {{ $produk->kode_produk }}</p>
                        <p class="text-center mb-1 small" style="color: #27ae60;">Rp {{ number_format($produk->harga, 0, ',', '.') }}</p>
                        <p class="text-muted text-center small">Kategori: {{ $produk->kategori->nama ?? 'Tidak ada' }}</p>
                    </div>

                    <div class="mt-3 text-center">
                        <button class="btn btn-sm mb-2 rounded-pill shadow-sm px-3 text-white" type="button"
                            style="background-color: #6c5ce7;" data-bs-toggle="collapse" data-bs-target="#deskripsi-{{ $produk->id }}">
                            <i class="bi bi-info-circle"></i> Deskripsi
                        </button>
                        <button class="btn btn-sm mb-2 rounded-pill shadow-sm px-3 text-white" type="button"
                            style="background-color: #636e72;" data-bs-toggle="collapse" data-bs-target="#aksi-{{ $produk->id }}">
                            <i class="bi bi-gear"></i> Aksi
                        </button>
                    </div>

                    <div class="collapse" id="deskripsi-{{ $produk->id }}">
                        <div class="bg-light rounded-3 p-3 mt-2 small text-muted">
                            {{ $produk->deskripsi }}
                        </div>
                    </div>

                    <div class="collapse" id="aksi-{{ $produk->id }}">
                        <div class="d-flex justify-content-center gap-2 mt-2">
                            <a href="{{ route('produk.edit', $produk->id) }}"
                                class="btn btn-sm rounded-pill shadow-sm px-3 text-white"
                                style="background-color: #f39c12;">
                                <i class="bi bi-pencil"></i> Edit
                            </a>
                            <form action="{{ route('produk.destroy', $produk->id) }}" method="POST"
                                onsubmit="return confirm('Apakah Anda yakin ingin menghapus produk ini?')">
                                @csrf
                                @method('DELETE')
                                <button type="submit"
                                    class="btn btn-sm rounded-pill shadow-sm px-3 text-white"
                                    style="background-color: #e74c3c;">
                                    <i class="bi bi-trash"></i> Hapus
                                </button>
                            </form>
                        </div>
                    </div>

                </div>
            </div>
        </div>
        @empty
        <div class="col-12 text-center text-muted mt-4">
            <i class="bi bi-emoji-frown fs-1"></i>
            <p class="mt-2">Produk tidak ditemukan.</p>
        </div>
        @endforelse
    </div>
</div>

<!-- Hover effect -->
<style>
    .card:hover {
        transform: translateY(-4px);
        box-shadow: 0 12px 24px rgba(0, 0, 0, 0.08);
    }
</style>
@endsection
