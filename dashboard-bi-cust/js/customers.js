/* =========================================================
   Sukun Group — canonical customer master
   Source: sukun-customers.md (294 pelanggan).
   C90 belum ada di master cabang, sehingga tampil sebagai
   pelanggan "belum ter-mapping" pada admin.
   Nilai omzet/qty/piutang dalam juta rupiah (jt), dialokasikan
   dari total cabang agar konsisten dengan js/branches.js.
   ========================================================= */

const SUKUN_CUSTOMER_ROWS = [
  ["C01", "C01G000061", "Isa Tk.", "C01936"],
  ["C01", "C01G000060", "Salbiyah Tk.", "C01936"],
  ["C01", "C01G000058", "Kenna Cell Tk.", "C01936"],
  ["C01", "C01G000055", "Bang Doel Tk.", "C01936"],
  ["C01", "C01G000054", "Al Amin Tk.", "C01936"],
  ["C02", "C02G000001", "Sumber Santoso Tk", "C02001"],
  ["C03", "C03G000001", "Honodo Tk", "C03001"],
  ["C03", "C03G000002", "Arto Moro Tk", "C03002"],
  ["C03", "C03G000003", "Murah Tk", "C03001"],
  ["C03", "C03G000004", "Jaya Agung", "C03001"],
  ["C03", "C03G000005", "Djiang Tk", "C03001"],
  ["C04", "C04G000002", "Rejeki Tk", "C04001"],
  ["C04", "C04G000003", "Morodadi Tk", "C04001"],
  ["C04", "C04G000004", "Banjar Tk", "C04001"],
  ["C04", "C04G000005", "Rejo Tk", "C04001"],
  ["C04", "C04G000006", "Bima Tk", "C04001"],
  ["C05", "C05G000001", "Nuri Tk", "C05051"],
  ["C05", "C05G000002", "Aris Tk.", "C05002"],
  ["C05", "C05G000003", "Dasiman Tk.", "C05002"],
  ["C05", "C05G000004", "Paing Tk.", "C05002"],
  ["C05", "C05G000005", "Boro Boro Tk.", "C05002"],
  ["C06", "C06G000001", "Abdullah M TK.", "C06001"],
  ["C06", "C06G000003", "Mufakat TK.", "C06001"],
  ["C06", "C06G000004", "Maju Jaya TK.", "C06001"],
  ["C06", "C06G000005", "KSU Utama Karya Jaya TK.", "C06001"],
  ["C06", "C06G000006", "Abdul Malik TK.", "C06001"],
  ["C07", "C07G000001", "Norjaya", "C07001"],
  ["C07", "C07G000002", "Masnu Tk", "C07001"],
  ["C07", "C07G000017", "Banjarsari Tk", "C07078"],
  ["C07", "C07G000018", "Mlekang Tk", "C07075"],
  ["C07", "C07G000019", "Sambiroto Tk", "C07076"],
  ["C08", "C08G000001", "Murni Tk", "C08001"],
  ["C08", "C08G000002", "Pangestu Tk", "C08001"],
  ["C08", "C08G000003", "Haryanto Tk", "C08001"],
  ["C08", "C08G000004", "Jaya Makmur Tk", "C08001"],
  ["C08", "C08G000005", "Serba Ada Tk / Teguh Sant", "C08001"],
  ["C09", "C09G000001", "Hotikdjan Tk", "C09001"],
  ["C10", "C10G000001", "Langgeng Tk", "C10015"],
  ["C10", "C10G000002", "Dwi Tuti Tk", "C10015"],
  ["C10", "C10G000003", "Sarwono Tk", "C10015"],
  ["C10", "C10G000004", "NON REGISTER", "C10482"],
  ["C10", "C10G000005", "Mita Tk", "C10015"],
  ["C11", "C11G000051", "Taruno Tk 01", "C11010"],
  ["C11", "C11G000052", "Rahayu2 Tk", "C11576"],
  ["C11", "C11G000053", "Makmur Jaya Tk", "C11010"],
  ["C11", "C11G000054", "Lutfi Tk", "C11010"],
  ["C11", "C11G000056", "Melati 29 tk", "C11109"],
  ["C12", "C12G000001", "Bella Tk", "C12530"],
  ["C12", "C12G000002", "Master Tk", "C12770"],
  ["C12", "C12G000003", "Nentih Tk", "C12725"],
  ["C12", "C12G000004", "Mulyani Tk", "C12183"],
  ["C12", "C12G000005", "Turasmi Tk", "C12725"],
  ["C13", "C13G000001", "Azaidah Tk", "C13003"],
  ["C13", "C13G000002", "NIDA Cell Tk", "C13003"],
  ["C13", "C13G000003", "Muchlas  Tk", "C13003"],
  ["C13", "C13G000004", "Diki Tk", "C13003"],
  ["C13", "C13G000005", "Toserba H Samidi Tk", "C13003"],
  ["C14", "C14G000003", "Yayuk tk", "C14260"],
  ["C14", "C14G000005", "Risa tk", "C14029"],
  ["C14", "C14G000006", "Berlian Tk", "C14029"],
  ["C14", "C14G000007", "Agung Tk", "C14029"],
  ["C14", "C14G000009", "Azis Tk", "C14116"],
  ["C15", "C15G000001", "Edi Tk", "C15046"],
  ["C15", "C15G000002", "Zida Mart Tk", "C15046"],
  ["C15", "C15G000003", "Jum Tk", "C15046"],
  ["C15", "C15G000005", "Wiji Tk", "C15046"],
  ["C15", "C15G000006", "Lia Tk", "C15046"],
  ["C16", "C16G000001", "Jaya Sakti Tk", "C16001"],
  ["C16", "C16G000003", "Srikandi Tk", "C16001"],
  ["C16", "C16G000004", "Maju Jaya Tk", "C16001"],
  ["C16", "C16G000005", "Purnomo Tk", "C16001"],
  ["C16", "C16G000006", "Sugianto Tk", "C16001"],
  ["C17", "C17G000001", "Rizky Tk.", "C17286"],
  ["C17", "C17G000002", "Sumilah Tk.", "C17286"],
  ["C17", "C17G000003", "Al Aziz Tk", "C17286"],
  ["C17", "C17G000004", "Jaya Tk.", "C17286"],
  ["C17", "C17G000005", "Ayu jaya Tk.", "C17286"],
  ["C18", "C18G000102", "Amin Tk", "C18061"],
  ["C18", "C18G000103", "Yuli Tk", "C18061"],
  ["C18", "C18G000105", "Galaksi Tk", "C18061"],
  ["C18", "C18G000106", "Trisna Jaya Tk", "C18061"],
  ["C18", "C18G000107", "Suliati Tk", "C18061"],
  ["C19", "C19G000007", "Wijaya Tk", "C19062"],
  ["C19", "C19G000008", "Sedana Tk", "C19062"],
  ["C19", "C19G000009", "Wayan Tk", "C19062"],
  ["C19", "C19G000010", "Alfafizky Tk edit", "C19062"],
  ["C19", "C19G000011", "Dodik Tk", "C19062"],
  ["C20", "C20G000001", "Tembakau Kuncoro Tk", "C20098"],
  ["C20", "C20G000002", "Afila Tk", "C20253"],
  ["C20", "C20G000004", "Barokah Eirawan Tk", "C20199"],
  ["C20", "C20G000005", "Aba Syaiful Tk", "C20247"],
  ["C20", "C20G000012", "Afif Tk", "C20247"],
  ["C21", "C21G000013", "Cahaya Cell Tk", "C21156"],
  ["C21", "C21G000014", "Siska Tk", "C21156"],
  ["C21", "C21G000019", "Rinem Tk", "C21156"],
  ["C21", "C21G000020", "Sri Tk", "C21156"],
  ["C21", "C21G000021", "Tumini Tk", "C21156"],
  ["C22", "C22G000001", "Narti Tk", "C22017"],
  ["C22", "C22G000003", "Sutini Tk", "C22017"],
  ["C22", "C22G000004", "Umul Tk", "C22017"],
  ["C22", "C22G000005", "Rini Tk", "C22017"],
  ["C22", "C22G000007", "Lancar Abadi Tk", "C22017"],
  ["C23", "C23G000003", "Suminah tk", "C23188"],
  ["C23", "C23G000004", "Mas bro tk", "C23188"],
  ["C23", "C23G000005", "Aldo Tk", "C23163"],
  ["C23", "C23G000006", "Fitri Tk", "C23184"],
  ["C23", "C23G000007", "Laris Madura Tk", "C23184"],
  ["C24", "C24G000001", "Titik Bu", "C24132"],
  ["C24", "C24G000002", "Widia Bu", "C24132"],
  ["C24", "C24G000003", "Luluk Tk", "C24132"],
  ["C24", "C24G000004", "Gibran Tk", "C24132"],
  ["C24", "C24G000006", "Istiana Bu", "C24132"],
  ["C25", "C25G000001", "Rona Tk", "C25123"],
  ["C25", "C25G000002", "Sahabat Tk", "C25084"],
  ["C25", "C25G000003", "EnamJaya Tk", "C25123"],
  ["C25", "C25G000004", "Hambali Tk", "C25154"],
  ["C25", "C25G000005", "Sahnim Tk", "C25154"],
  ["C26", "C26G000005", "Iin Tk", "C26133"],
  ["C26", "C26G000006", "Ganti Toko 1 Tk", "C26107"],
  ["C26", "C26G000009", "Zahra Tk", "C26026"],
  ["C26", "C26G000017", "Putry Tk", "C26061"],
  ["C26", "C26G000019", "Nazma tk", "C26138"],
  ["C27", "C27G000001", "PT. TIGA HA SEJAHTERA  MA", "C27001"],
  ["C27", "C27G000002", "Yoni Sutantyo Tk", "C27001"],
  ["C28", "C28G000001", "Anugrah Tk", "C28094"],
  ["C28", "C28G000002", "Suti Tk", "C28006"],
  ["C28", "C28G000003", "Adi Tk", "C28006"],
  ["C28", "C28G000004", "Sarimulya Tk", "C28006"],
  ["C28", "C28G000005", "Marcela Tk", "C28006"],
  ["C29", "C29G000001", "Non Register Tk", "C29028"],
  ["C29", "C29G000003", "Non Register Tk", "C29027"],
  ["C29", "C29G000004", "Non Register Tk", "C29110"],
  ["C29", "C29G000005", "Non Register Tk", "C29032"],
  ["C29", "C29G000006", "Non Registre Tk", "C29110"],
  ["C30", "C30G000001", "Ali Mahmudi Tk", "C30206"],
  ["C30", "C30G000002", "Putra Kuningan Tk", "C30205"],
  ["C30", "C30G000065", "Hani Tk", ""],
  ["C30", "C30G000003", "Kita Tk", "C30002"],
  ["C30", "C30G000066", "Ahyar Tk", ""],
  ["C31", "C31G000001", "Diel Tk", "C31135"],
  ["C31", "C31G000005", "Harapan Bersaudara Tk", "C31135"],
  ["C31", "C31G000007", "Manarita Abadi Tk", "C31013"],
  ["C31", "C31G000009", "Naya Tk", "C31013"],
  ["C31", "C31G000010", "Cahaya Matahari Tk", "C31135"],
  ["C32", "C32G000003", "Anik Tk", "C32127"],
  ["C32", "C32G000006", "Indonesia Tk", "C32027"],
  ["C32", "C32G000007", "Marno Tk", "C32027"],
  ["C32", "C32G000008", "Kartini Tk", "C32027"],
  ["C32", "C32G000009", "Annaja Tk", "C32127"],
  ["C33", "C33G000022", "DoLi Tk", "C33106"],
  ["C33", "C33G000023", "Berkat Usaha Tk", "C33106"],
  ["C33", "C33G000026", "Doraemon Tk", "C33004"],
  ["C33", "C33G000027", "Abang  Fer Tk", "C33106"],
  ["C33", "C33G000028", "2 Saudara Tk", "C33106"],
  ["C34", "C34G000036", "Ida Tk", "C34004"],
  ["C34", "C34G000038", "Johar Tk", "C34004"],
  ["C34", "C34G000040", "Bali Jaya Tk", "C34004"],
  ["C34", "C34G000041", "Kapindon Tk", "C34004"],
  ["C34", "C34G000138", "Mutiara Tk", "C34083"],
  ["C35", "C35G000001", "Nanda Tk", "C35123"],
  ["C35", "C35G000002", "Dwi Tk", "C35123"],
  ["C35", "C35G000003", "Topo Tk", "C35123"],
  ["C35", "C35G000006", "Suprihati Tk", "C35123"],
  ["C35", "C35G000008", "Sumali Tk", "C35096"],
  ["C36", "C36G000027", "Bunga Cell Tk", "C36300"],
  ["C36", "C36G000028", "Tj Pootsal Tk", "C36300"],
  ["C36", "C36G000030", "Alfatih Tk", "C36300"],
  ["C36", "C36G000031", "RirinTk", "C36300"],
  ["C36", "C36G000034", "Marni Tk", "C36300"],
  ["C37", "C37G000051", "Putri Tunggal Tk", "C37038"],
  ["C37", "C37G000054", "Dayat Tk", "C37038"],
  ["C37", "C37G000055", "Cucun Tk", "C37133"],
  ["C37", "C37G000063", "Cica Tk", "C37133"],
  ["C37", "C37G000121", "Nazwa Tk", "C37133"],
  ["C38", "C38G000001", "Cheryl Tk", "C38042"],
  ["C38", "C38G000002", "Arah 719 Tk", "C38854"],
  ["C38", "C38G000003", "Rini Tk", "C38854"],
  ["C38", "C38G000004", "Om Boy Tk", "C38027"],
  ["C38", "C38G000008", "Elis Tk", "C38027"],
  ["C39", "C39G000044", "Tiansyah Tk", "C39082"],
  ["C39", "C39G000062", "Bangka Tk", "C39006"],
  ["C39", "C39G000063", "Anyar Tk", "C39001"],
  ["C39", "C39G000064", "Andi Tk", "C39082"],
  ["C39", "C39G000066", "Sumber Rejeki Tk", "C39006"],
  ["C40", "C40G000019", "Nila Tk", "C40079"],
  ["C40", "C40G000034", "Ali Endang Tk", "C40093"],
  ["C40", "C40G000035", "Anugrah Ilahi Tk", "C40027"],
  ["C40", "C40G000037", "Sikam Tk", "C40093"],
  ["C40", "C40G000038", "Mutiara Jaya Tk", "C40027"],
  ["C41", "C41G000001", "Amey Tk", "C41115"],
  ["C41", "C41G000002", "Asmar Tk", "C41049"],
  ["C41", "C41G000003", "Arifin Tk", "C41049"],
  ["C41", "C41G000004", "Madura Indra Tk", "C41048"],
  ["C41", "C41G000005", "3 Bersaudara Tk", "C41115"],
  ["C42", "C42G000001", "Haikal Tk", "C42211"],
  ["C42", "C42G000002", "Mimin Tk", "C42211"],
  ["C42", "C42G000003", "Mutiara Tk", "C42211"],
  ["C42", "C42G000004", "Eti Tk", "C42211"],
  ["C42", "C42G000005", "Jutek Tk", "C42211"],
  ["C44", "C44G000001", "Muntiah Tk", "C44046"],
  ["C44", "C44G000002", "Imron Tk", "C44046"],
  ["C44", "C44G000003", "Tutik Tk", "C44046"],
  ["C44", "C44G000004", "Murni Tk", "C44046"],
  ["C44", "C44G000005", "Ashila Tk", "C44046"],
  ["C45", "C45G000001", "Promosi DS", "C45001"],
  ["C46", "C46G000001", "Semarang", "C46001"],
  ["C46", "C46G000002", "Agen Juana", "C46001"],
  ["C46", "C46G000003", "Jepara", "C46001"],
  ["C46", "C46G000004", "Blora", "C46001"],
  ["C46", "C46G000005", "Purwodadi", "C46001"],
  ["C47", "C47G011215", "Wayan Tk", "C47271"],
  ["C47", "C47G011218", "Ali Nurdin Tk", "C47319"],
  ["C47", "C47G010073", "Doni Tk", "C47271"],
  ["C47", "C47G010074", "Komang Tk", "C47271"],
  ["C47", "C47G010093", "Sempurna Tk", "C47321"],
  ["C48", "C48G000001", "Promosi Sugiyono", "C48001"],
  ["C49", "C49G000001", "Promosi RB", "C49001"],
  ["C50", "C50G000010", "Lilis Tk", "C50002"],
  ["C50", "C50G000014", "Fauzy 2 Tk", "C50132"],
  ["C50", "C50G000018", "BP Pandan Tk", "C50240"],
  ["C50", "C50G000037", "Yati Tk", "C50132"],
  ["C50", "C50G000038", "Yaya Tk", "C50236"],
  ["C51", "C51G000001", "Paket Lebaran", "C51001"],
  ["C52", "C52G000001", "Heru Fathoni Tk", "C52001"],
  ["C52", "C52G000002", "Ariana Tk", "C52008"],
  ["C52", "C52G000003", "Sutarno Tk", "C52022"],
  ["C52", "C52G000004", "Rusty Tk", "C52017"],
  ["C52", "C52G000005", "Agus Tk", "C52005"],
  ["C53", "C53G000001", "Fina Tk", "C53021"],
  ["C53", "C53G000005", "Rivel Tk", "C53001"],
  ["C53", "C53G000007", "4 saudara Tk", "C53021"],
  ["C53", "C53G000008", "Lestari Tk", "C53021"],
  ["C53", "C53G000009", "Dika Tk", "C53021"],
  ["C54", "C54G000001", "Arka tk", "C54060"],
  ["C54", "C54G000002", "Warung Jihan tk", "C54060"],
  ["C54", "C54G000003", "Warung sembako Laksono tk", "C54060"],
  ["C54", "C54G000004", "Bedah tk", "C54060"],
  ["C54", "C54G000011", "Zakir Lubis tk", "C54060"],
  ["C55", "C55G000001", "Hj Ahmad Mulyadi Tk", "C55004"],
  ["C55", "C55G000002", "Hidayah Tk", "C55004"],
  ["C55", "C55G000003", "Hj Mus Tk", "C55004"],
  ["C55", "C55G000004", "Anugrah Tk", "C55004"],
  ["C55", "C55G000006", "Sri Tk", "C55004"],
  ["C57", "C57G000001", "Gieng Day Investment", "C57001"],
  ["C58", "C58G000001", "Rohim DS", "C58090"],
  ["C58", "C58G000002", "Non Register", "C58090"],
  ["C58", "C58G000003", "Angga DS", "C58103"],
  ["C58", "C58G000004", "Non Register", "C58103"],
  ["C58", "C58G000005", "Non Register", "C58077"],
  ["C59", "C59G000003", "H. Muhamad 1 Tk", "C59048"],
  ["C59", "C59G000004", "Wira Putra Tk", "C59218"],
  ["C59", "C59G000005", "Hasibuan Tk", "C59218"],
  ["C59", "C59G000009", "Husna Tk", "C59218"],
  ["C59", "C59G000010", "Benny Tk", "C59047"],
  ["C60", "C60G000001", "Barokah Tk", "C60012"],
  ["C60", "C60G000002", "Aqila Tk", "C60012"],
  ["C60", "C60G000003", "Agung Tk", "C60012"],
  ["C60", "C60G000004", "Karsimi Tk", "C60012"],
  ["C60", "C60G000005", "Utik Tk", "C60012"],
  ["C61", "C61G000001", "muji jaya", "C61007"],
  ["C61", "C61G000002", "Tatik tk", "C61001"],
  ["C61", "C61G000003", "NGATINI TK", "C61038"],
  ["C61", "C61G000004", "es teh 28", "C61001"],
  ["C61", "C61G000005", "PURWATI TK", "C61038"],
  ["C62", "C62G000001", "Hikmah Tk", "C62236"],
  ["C62", "C62G000002", "Berkah Tk", "C62236"],
  ["C62", "C62G000004", "Parti Tk", "C62236"],
  ["C62", "C62G000006", "Tugino Tk", "C62236"],
  ["C62", "C62G000008", "Maryati Tk", "C62236"],
  ["C63", "C63G000001", "Adya putra Tk", "C63289"],
  ["C63", "C63G000002", "Yani Tk", "C63289"],
  ["C63", "C63G000027", "Alif Tk", "C63289"],
  ["C63", "C63G000029", "Tiga dara Tk", "C63289"],
  ["C63", "C63G000030", "Rian Tk", "C63289"],
  ["C64", "C64G000001", "Ekita Tk", "C64013"],
  ["C64", "C64G000002", "Nuri Tk", "C64013"],
  ["C64", "C64G000003", "Romli Tk", "C64013"],
  ["C64", "C64G000004", "Sumber Rejeki Tk", "C64013"],
  ["C64", "C64G000005", "Budi TK", "C64013"],
  ["C65", "C65G000001", "Isa Tk.", "C65003"],
  ["C65", "C65G000002", "Salbiyah Tk.", "C65003"],
  ["C65", "C65G000003", "Kenna Cell Tk.", "C65397"],
  ["C65", "C65G000004", "Yuni Tk.", "C65238"],
  ["C65", "C65G000006", "Al Amin Tk.", "C65003"],
  ["C66", "C66G000001", "Dede Tk", "C66156"],
  ["C66", "C66G000002", "Eman Tk", "C66032"],
  ["C66", "C66G000003", "Hasanah Tk", "C66156"],
  ["C66", "C66G000004", "Aji Tk", "C66048"],
  ["C66", "C66G000007", "Rizki Tk", "C66007"],
  ["C90", "C12G000260", "Sobaryanti Tk", "C12095"],
  ["C90", "C12G000261", "Rochyadi Tk", "C12095"],
  ["C90", "C12G000262", "Nela Tk", "C12444"],
  ["C90", "C12G000263", "Arofah Tk", "C12095"],
  ["C90", "C12G000264", "Laeli Tk", "C12095"]
];

const SUKUN_CUSTOMER_SEGMENTS = ['Toko Ritel', 'Grosir', 'Ritel Modern', 'Horeka'];

const sukunCustomerHash = value => {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
};

const sukunCustomerSegment = (name, hash) => {
  const upper = name.toUpperCase();
  if (upper.startsWith('PT') || upper.includes('PT.')) return 'Ritel Modern';
  if (upper.startsWith('CV') || upper.startsWith('UD') || upper.includes('AGEN') || upper.includes(' DS')) return 'Grosir';
  return hash % 11 === 0 ? 'Horeka' : 'Toko Ritel';
};

const sukunCustomerPhone = hash => {
  const area = ['021', '024', '031', '0274', '0271', '061', '0411', '0341', '0711', '0361'][hash % 10];
  const first = String(1000 + (hash % 9000));
  const second = String(1000 + ((hash >>> 5) % 9000));
  return area + '-' + first + ' ' + second;
};

const sukunCustomerJoined = hash => {
  const year = 2021 + (hash % 5);
  const month = String(1 + ((hash >>> 3) % 12)).padStart(2, '0');
  const day = String(1 + ((hash >>> 7) % 28)).padStart(2, '0');
  return year + '-' + month + '-' + day;
};

const SUKUN_CUSTOMERS = (() => {
  const base = SUKUN_CUSTOMER_ROWS.map(([branchCode, code, name, route]) => {
    const branch = SUKUN_BRANCH_BY_CODE.get(branchCode) || null;
    const hash = sukunCustomerHash(code);
    return {
      code,
      name,
      route: route || '',
      routeLabel: route || 'Tanpa Rute',
      branchCode,
      mapped: Boolean(branch),
      branch: branch ? branch.name : '',
      city: branch ? branch.city : '',
      segmen: sukunCustomerSegment(name, hash),
      growth: Math.round((((hash >>> 3) % 260) - 80)) / 10,
      phone: sukunCustomerPhone(hash),
      joined: sukunCustomerJoined(hash),
      status: hash % 23 === 0 ? 'Nonaktif' : 'Aktif',
      omzet: 0,
      qty: 0,
      transaksi: 0,
      lancar: 0,
      b30: 0,
      b60: 0,
      b90: 0,
      piutang: 0
    };
  });

  SUKUN_BRANCHES.forEach(branch => {
    const hasCustomers = base.some(customer => customer.branchCode === branch.code);
    if (hasCustomers) return;
    const hash = sukunCustomerHash(branch.code);
    base.push({
      code: branch.code + 'G000000',
      name: 'Outlet ' + branch.name,
      route: '',
      routeLabel: 'Tanpa Rute',
      branchCode: branch.code,
      mapped: true,
      branch: branch.name,
      city: branch.city,
      segmen: 'Toko Ritel',
      growth: Math.round((((hash >>> 3) % 260) - 80)) / 10,
      phone: sukunCustomerPhone(hash),
      joined: sukunCustomerJoined(hash),
      status: 'Aktif',
      synthetic: true,
      omzet: 0,
      qty: 0,
      transaksi: 0,
      lancar: 0,
      b30: 0,
      b60: 0,
      b90: 0,
      piutang: 0
    });
  });

  const groups = new Map();
  base.filter(customer => customer.mapped).forEach(customer => {
    if (!groups.has(customer.branchCode)) groups.set(customer.branchCode, []);
    groups.get(customer.branchCode).push(customer);
  });

  groups.forEach((customers, branchCode) => {
    const branch = SUKUN_BRANCH_BY_CODE.get(branchCode);
    const weights = customers.map(customer =>
      0.8 + (sukunCustomerHash(customer.code) % 41) / 100);
    const omzet = splitBranchTotal(branch.omzet, weights);
    const qty = splitBranchTotal(branch.qty, weights);
    const transaksi = splitBranchTotal(branch.transaksi, weights);
    const lancar = splitBranchTotal(Math.round(branch.lancar * 10), weights).map(value => value / 10);
    const b30 = splitBranchTotal(Math.round(branch.b30 * 10), weights).map(value => value / 10);
    const b60 = splitBranchTotal(Math.round(branch.b60 * 10), weights).map(value => value / 10);
    const b90 = splitBranchTotal(Math.round(branch.b90 * 10), weights).map(value => value / 10);

    customers.forEach((customer, index) => {
      customer.omzet = omzet[index];
      customer.qty = qty[index];
      customer.transaksi = transaksi[index];
      customer.lancar = lancar[index];
      customer.b30 = b30[index];
      customer.b60 = b60[index];
      customer.b90 = b90[index];
    });
  });

  base.filter(customer => !customer.mapped).forEach(customer => {
    const hash = sukunCustomerHash(customer.code);
    customer.omzet = 6 + (hash % 13);
    customer.qty = 1200 + (hash % 2600);
    customer.transaksi = 2 + (hash % 5);
    customer.lancar = (hash % 40) / 10;
    customer.b30 = (hash % 25) / 10;
    customer.b60 = (hash % 12) / 10;
    customer.b90 = (hash % 8) / 10;
  });

  base.forEach(customer => {
    customer.piutang = Math.round(
      (customer.lancar + customer.b30 + customer.b60 + customer.b90) * 10
    ) / 10;
  });

  return base;
})();

const SUKUN_CUSTOMER_ENTITIES = SUKUN_CUSTOMERS.filter(customer => customer.mapped);
const SUKUN_CUSTOMERS_BY_BRANCH = new Map();

SUKUN_CUSTOMER_ENTITIES.forEach(customer => {
  if (!SUKUN_CUSTOMERS_BY_BRANCH.has(customer.branchCode)) {
    SUKUN_CUSTOMERS_BY_BRANCH.set(customer.branchCode, []);
  }
  SUKUN_CUSTOMERS_BY_BRANCH.get(customer.branchCode).push(customer);
});
