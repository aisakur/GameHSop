@extends('layouts.app')

@section('content')
<div class="container mt-5">
    <div class="card shadow-lg border-0">
        <div class="card-body">
            <h2 class="text-center mb-4 font-weight-bold text-primary">🛒 Keranjang Belanja</h2>

            @if(session('success'))
                <div class="alert alert-success alert-dismissible fade show" role="alert">
                    {{ session('success') }}
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
            @endif

            @if(count($keranjang) > 0)
                <div class="table-responsive">
                    <table class="table table-hover align-middle">
                        <thead class="table-primary text-center">
                            <tr>
                                <th scope="col">Foto</th>
                                <th scope="col">Nama Produk</th>
                                <th scope="col">Harga</th>
                                <th scope="col">Jumlah</th>
                                <th scope="col">Subtotal</th>
                                <th scope="col">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            @foreach($keranjang as $id => $item)
                                <tr class="text-center">
                                    <td>
                                        <img src="{{ Storage::url($item['foto']) }}" width="80" class="img-thumbnail" alt="{{ $item['nama'] }}">
                                    </td>
                                    <td>{{ $item['nama'] }}</td>
                                    <td>Rp{{ number_format($item['harga'], 0, ',', '.') }}</td>
                                    <td>{{ $item['jumlah'] }}</td>
                                    <td>Rp{{ number_format($item['harga'] * $item['jumlah'], 0, ',', '.') }}</td>
                                    <td>
                                        <a href="{{ route('keranjang.remove', $id) }}"
                                           class="btn btn-outline-danger btn-sm"
                                           onclick="return confirm('Yakin ingin menghapus item ini dari keranjang?')">
                                            <i class="bi bi-trash"></i> Hapus
                                        </a>
                                    </td>
                                </tr>
                            @endforeach
                        </tbody>
                    </table>
                </div>

                <div class="d-flex justify-content-between align-items-center mt-4">
                    <a href="{{ route('keranjang.clear') }}"
                       class="btn btn-outline-warning"
                       onclick="return confirm('Yakin ingin mengosongkan seluruh keranjang?')">
                        <i class="bi bi-x-circle"></i> Kosongkan Keranjang
                    </a>

                    <form action="{{ route('checkout') }}" method="GET">
                        @csrf
                        <button type="submit" class="btn btn-success">
                            <i class="bi bi-cart-check"></i> Checkout
                        </button>
                    </form>
                </div>
            @else
                <div class="text-center mt-5">
                    <h5 class="text-muted">Keranjang Anda kosong 😢</h5>
                    <a href="{{ route('produk.index') }}" class="btn btn-primary mt-3">
                        <i class="bi bi-arrow-left"></i> Belanja Sekarang
                    </a>
                </div>
            @endif
        </div>
    </div>
</div>
@endsection
