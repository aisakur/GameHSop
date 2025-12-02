<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Transaksi;
use App\Models\TransaksiDetail;
use Illuminate\Support\Facades\DB;

class CheckoutController extends Controller
{
    public function index()
    {
        // Ambil keranjang dari SESSION, bukan model
        $keranjang = session('keranjang', []);

        if (empty($keranjang)) {
            return redirect()->route('keranjang.index')->with('error', 'Keranjang masih kosong!');
        }

        // Hitung total
        $total = collect($keranjang)->sum(function ($item) {
            return $item['harga'] * $item['jumlah'];
        });

        return view('checkout', compact('keranjang', 'total'));
    }

    public function process(Request $request)
    {
        $request->validate([
            'nama_penerima' => 'required|string|max:255',
            'alamat' => 'required|string|max:255',
            'telepon' => 'required|string|max:20',
            'catatan' => 'nullable|string|max:255',
        ]);

        DB::beginTransaction();

        try {
            $user = auth()->user();
            $keranjang = session('keranjang', []);

            if (empty($keranjang)) {
                return redirect()->route('keranjang.index')->with('error', 'Keranjang masih kosong.');
            }

            $total = collect($keranjang)->sum(function ($item) {
                return $item['harga'] * $item['jumlah'];
            });

            // Buat transaksi
            $transaksi = Transaksi::create([
                'user_id' => $user->id,
                'tanggal' => now(),
                'total' => $total,
                'status' => 'pending',
                'nama_penerima' => $request->nama_penerima,
                'alamat' => $request->alamat,
                'telepon' => $request->telepon,
                'catatan' => $request->catatan,
            ]);

            // Detail transaksi
            foreach ($keranjang as $produkId => $item) {
                TransaksiDetail::create([
                    'transaksi_id' => $transaksi->id,
                    'produk_id' => $produkId,
                    'jumlah' => $item['jumlah'],
                    'harga' => $item['harga'],
                ]);
            }

            // Hapus session keranjang
            session()->forget('keranjang');

            DB::commit();

            return redirect()->route('checkout')->with('success', 'Transaksi berhasil diproses!');
        } catch (\Exception $e) {
            DB::rollback();
            return back()->with('error', 'Terjadi kesalahan: ' . $e->getMessage());
        }
    }
}
