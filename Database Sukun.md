# Database

| Tabel Lama | Pref CXX | Tabel Baru | Deskripsi |
| --- | --- | --- | --- |
| absen | yes | presences | absensi petugas melalui web |
| alog | yes | admin_logs | log admin kp korlap login web |
| android_bon | yes | android_sales_debts | sales bon rokok melalui android |
| android_log | yes | android_logs | log login sales melalui android |
| android_ses | yes | android_sessions | log logout sales melalui android |
| android_user | yes | android_users | user pass sales untuk login android |
| apk | yes | app_versions | versi apk dan link download |
| balik | yes | sales_returns | pengembalian retur ke pusat |
| bandrol | yes | cukai_prices | harga rokok berdasarkan tahun cukai untuk retur |
| bank | yes | banks | daftar nama bank |
| beku | yes | cust_debt_freezes | piutang pelanggan beku (blm terbayar lama) |
| biaya | yes | branch_costs | anggaran biaya cabang |
| bon | yes | approved_sales_debts | bon sales yang sudah di ACC |
| bonsmt | yes | temporary_debts | pengajuan bon dari kas besar |
| brand | yes | brands | Data brand rokok sukun dan rokok lain |
| cabang | no  | branches | cabang / perwakilan dati PT.SWI |
| cabut | yes | debt_cancellations | Cabut pengajuan bon dari kas besar |
| changestok | yes | change_stocks | perubahan status stok dari baik ke rusak |
| cocok | yes | debt_payments | pembayaran hutang cabang/perwakilan ke pusat |
| cocokpusat | no  | central_debt_payments | penerimaan pembayaran hutang dari cabang |
| company | no  | manufacturers | Perusahaan pabrik rokok yang di distribusikan PT SWI |
| cukai | no  | excise_taxes | harga cukai per brand |
| djo | yes | routes | jalur petugas |
| gaji | no  | salaries | gaji petugas |
| harga | no  | product_price_lists | harga rokok jual berdasarkan kategori pelanggan |
| hgrokok | no  | product_prices | history harga rokok |
| hutang | yes | branch_debts | hutang perwakilan ke pusat |
| hutangpusat | no  | central_branch_debts | hutang perwakilan ke pusat -> dijadikan satu dengan atasnya |
| insentif | no  | incentives | insentif petugas |
| jalurptg | yes | officer_routes | pembagian jalur per petugas |
| jenispromo | no  | promo_types | kategori jenis promo |
| jual | yes | sales_transactions | penjualan rokok ke pelanggan |
| kas | yes | balances | kas besar perwakilan dari penjualan |
| kaskecil | yes | small_balances | pengeluaran biaya harian petugas/ sales |
| kaskecilganti | yes | small_changes | ganti biaya operasional /kas kecil dari pusat ke perwakilan |
| katplgn | no  | customer_categories | kategori pelanggan |
| kecamatan | no  | districts | kota, kecamatan, desa yang di bawaahi perwakilan |
| kecil | no  | small_balance_activities | Kategori pengeluaran operasional petugas |
| kecilsub | no  | small_balance_sub_activities | sub kategori pengeluaran operasional sales |
| kelebihan | yes | branch_excess | rekap kelebihan perwakilan per bulan |
| kembali | yes | return_stocks | pengembalian stok sales ke gudang perwakilan |
| kendaraan | no  | vehicles | data kendaraan di perwakilan |
| kiriman | no  | shipments | pengiriman rokok dari pusat ke perwakilan |
| komitmen | yes | sales_commits | komitmen penjualan sales |
| komitrokok | no  | product_commits | brand focus komitmen di perwakilan |
| kunjungan | yes | sales_visits | kunjungan sales ke pelanggan |
| langgan | yes | customer_debts | piutang pelanggan |
| langgan_bon | yes | sales_debts | sales bon nota piutang |
| langgan_kembali | yes | return_debts | sales mengambalikan bon nota piutang |
| langgan_posisi | yes | position_debts | posisi bon nota piutang oleh sales |
| lockandroid | no  | android_locks | buka / tutup koneksi android jika neraca closing |
| ongkos | yes | recap_branch_costs | rekap biaya perwakilan bulanan |
| opmobil | no  | vehicle_operations | biaya sewa mobil perwakilan |
| pemasukan | yes | incomes | pemasukan selain penjualan ke kas besar |
| pembetulan_log | no  | correction_logs | log koreksi kesalahan perhitungan stok, kas, dsb |
| petugas | no  | officers | semua petugas |
| petugasdanru | no  | officer_leaders | petugas danru /TL yang membawahi sales |
| plgn | yes | customers | pelanggan |
| plgnup | yes | customer_histories | history kategori pelanggan |
| rekapongkos | yes | operation_recaps | rekap biaya operasional perwakilan per bulan |
| rekening |     | bank_accounts | rekening bank untuk setoran perwakilan ke pusat |
| retur | yes | customer_returns | retur dari pelanggan ke sales |
| rokok | no  | products | master rokok |
| rusak | yes | broken_stocks | pengembalian stok rusak dari perwakilan ke pusat |
| sampah_jual | no  | deleted_sales_transactions | hapus penjualan manual |
| sampah_langgan | no  | deleted_cust_debts | hapus piutang pelanggan manual |
| sampah_saur | no  | deleted_payment_cust_debts | hapus pembayaran piutang pelanggan - manual |
| saur | yes | payment_customer_debts | pembayaran piutang pelanggan |
| saurbeku | yes | frozen_debt_payments | pembayaran piutang beku pelanggan |
| shutang | yes | retur_debt_payments | catatan pembayaran hutang perwakilan ke pusat dan sisa hutang |
| sisa | yes | remaining_stocks | sisa stok petugas / sales |
| sistem | no  | system_notifications | informasi ke admin melalui menu informasi |
| smt | yes | sum_temporary_debts | sisa dari bon sementara kas besar yang belum di bayarkan atau di tutup |
| stock | yes | stocks | stok gudang perwakilan |
| stoko | yes | officer_stocks | stok rokok di pelanggan |
| tampil | no  | product_displays | daftar rokok yang berlaku di perwakilan |
| tampilbonus | no  | bonus_displays | setelan petugas untuk bonus |
| tampilcangkang | no  | cangkang_displays | setelan petugas untuk promosi cangkang |
| tampilharga | no  | price_displays | setelan petugas yang boleh edit harga jual |
| tampilmoster | no  | moster_displays | setelan petugas untuk promosi moster |
| tampilretur | no  | return_displays | setelan petugas untuk retur |
| tampilsample | no  | display_samples | setelan petugas untuk promosi sample |
| target | yes | target_sales | C0 .... target penjualan sales |
| target_hari | yes | daily_target_sales | C0 .... target penjualan sales harian |
| terima | yes | goods_receipts | penerimaan rokok yang dikirim dari pusat |
| transferbiaya | no  | cost_transfers | penggantian biaya operasional perwakilan dari pusat |
| unit | no  | units | master unit yang membawahi perwakilan |
| upload | no  | uploads | pencatatan petugas upload dari android |
| user | no  | users | user password admin |
| user_error | no  | login_logs | login dengan username password yang salah |
| wilayah | no  | regions | data kabupaten kota kecamatan desa BPS 2025 |
