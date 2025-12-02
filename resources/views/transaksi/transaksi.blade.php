@extends('layouts.app')

@section('content')
<div class="container mt-5">
    <div class="card shadow-sm border-0">
        <div class="card-body">
            <h3 class="mb-4 text-primary text-center">📄 Riwayat Transaksi Saya</h3>

            @if(session('success'))
                <div class="alert alert-success alert-dismissible fade show" role="alert">
                    {{ session('success') }}
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
            @endif

            <div class="table-responsive">
                <table class="table table-hover align-middle">
                    <thead class="table-primary text-center">
                        <tr>
                            <th>Nama Pembeli</th>
                            <th>Harga</th>
                            <th>Status</th>
                            <th>Tanggal</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        @forelse($transaksis as $transaksi)
                            <tr class="text-center">
                                <td>{{ $transaksi->user->name ?? '-' }}</td>
                                <td>Rp {{ number_format($transaksi->harga, 0, ',', '.') }}</td>
                                <td>
                                    @switch($transaksi->status)
                                        @case('Selesai')
                                            <span class="badge bg-success">Selesai</span>
                                            @break
                                        @case('Disetujui Admin')
                                            <span class="badge bg-info text-dark">Disetujui</span>
                                            @break
                                        @case('Pending')
                                            <span class="badge bg-warning text-dark">Pending</span>
                                            @break
                                        @default
                                            <span class="badge bg-secondary">{{ $transaksi->status }}</span>
                                    @endswitch
                                </td>
                                <td>{{ $transaksi->created_at->format('d-m-Y H:i') }}</td>
                                <td>
                                    @if($transaksi->status == 'Disetujui Admin') 
                                        <form action="{{ route('transaksi.bayar', $transaksi->id) }}" method="POST" class="d-inline">
                                            @csrf
                                            <button type="submit" class="btn btn-sm btn-primary">
                                                <i class="bi bi-wallet2"></i> Bayar
                                            </button>
                                        </form>
                                    @elseif($transaksi->status == 'Pending')
                                        <span class="text-warning d-block mb-1">⏳ Diproses</span>
                                        <form action="{{ route('transaksi.clear', $transaksi->id) }}" method="POST" class="d-inline">
                                            @csrf
                                            <button type="submit" class="btn btn-sm btn-danger">
                                                <i class="bi bi-x-circle"></i> Batal
                                            </button>
                                        </form>
                                    @elseif($transaksi->status == 'Selesai')
                                        <a href="{{ route('transaksi.cetak', $transaksi->id) }}" target="_blank" class="btn btn-sm btn-success">
                                            <i class="bi bi-file-earmark-pdf"></i> Cetak PDF
                                        </a>
                                    @endif
                                </td>
                            </tr>
                        @empty
                            <tr>
                                <td colspan="5" class="text-center text-muted py-4">
                                    <i class="bi bi-cart-x fs-3"></i><br>
                                    Belum ada transaksi.
                                </td>
                            </tr>
                        @endforelse
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</div>
@endsection
