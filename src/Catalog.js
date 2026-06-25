import React, { Fragment } from 'react';

class Catalog extends React.Component {

  constructor() {
    super();

    // Data 8 buku disimpan dalam array 2 dimensi
    // Format tiap buku: [gambar, judul, penulis, penerbit, tahun]
    this.books = [
      ["buku1.jpeg", "Menguasai Pemrograman Berorientasi Objek", "Ade Rahmat Iskandar", "Informatika", "2020"],
      ["buku2.jpeg", "Dasar-Dasar Pemrograman dengan .NET",      "Ade Rahmat Iskandar", "Informatika", "2019"],
      ["buku3.jpeg", "Metodologi Pengembangan Sistem Informasi", "Samiaji Sarosa",      "Indeks",      "2017"],
      ["buku4.jpeg", "Struktur Data",                            "Rosa A.S",            "Modula",      "2018"],
      ["buku5.jpeg", "Dasar Pemrograman Python 3",               "Abdul Kadir",         "Andi Publisher", "2018"],
      ["buku6.jpeg","Sistem Basis Data Dan Sql",                "Didik Setiyadi",      "Mitra Wacana Media", "2020"],
      ["buku7.jpeg", "Perancangan Basis Data Teori",             "Suhartini",           "Deepublish",  "2020"],
      ["buku8.jpeg", "Teori Dan Praktek Sistem Operasi",         "Zaid Romegar Mair",   "Deepublish",  "2018"],
    ];
  }

  render() {
    // bookList adalah array yang akan diisi JSX card buku
    let bookList = [];

    // Loop setiap buku, buat card-nya
    for (let i = 0; i < this.books.length; i++) {
      let book = this.books[i];

      bookList.push(
        <div className="col-sm-6 col-lg-4 mb-4 book" key={i}>
          <div className="card text-center">
            <div className="card-body">
              <img
                src={`img/${book[0]}`}
                width="150px"
                height="200px"
                style={{ marginBottom: "10px" }}
                alt={book[1]}
              />
              <h5 className="card-title title">{book[1]}</h5>
              <p className="card-text author">{book[2]}</p>
              <p className="card-text text-muted publisher">
                {book[3]} <small className="year">{book[4]}</small>
              </p>
            </div>
          </div>
        </div>
      );
    }

    return (
      <Fragment>
        {bookList}
      </Fragment>
    );
  }
}

export default Catalog;