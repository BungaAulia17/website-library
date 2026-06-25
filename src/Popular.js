import React, { Fragment } from 'react';

class Popular extends React.Component {

  constructor() {
    super();

    this.popularBooks = [
      ["buku1.jpeg", "Menguasai Pemrograman Berorientasi Objek", "Ade Rahmat Iskandar", "Informatika", "2020"],
      ["buku5.jpeg", "Dasar Pemrograman Python 3",               "Abdul Kadir",         "Andi Publisher", "2018"],
      ["buku6.jpeg","Sistem Basis Data Dan Sql",                "Didik Setiyadi",      "Mitra Wacana Media", "2020"],
    ];
  }

  render() {
    let popularList = [];

    for (let i = 0; i < this.popularBooks.length; i++) {
      let book = this.popularBooks[i];

      popularList.push(
        <div className="col-sm-6 col-lg-4 mb-4" key={i}>
          <div className="card text-center">
            <div className="card-body">
              <img
                src={`img/${book[0]}`}
                width="150px"
                height="200px"
                style={{ marginBottom: "10px" }}
                alt={book[1]}
              />
              <h5 className="card-title">{book[1]}</h5>
              <p className="card-text">{book[2]}</p>
              <p className="card-text text-muted">
                {book[3]} <small>{book[4]}</small>
              </p>
            </div>
          </div>
        </div>
      );
    }

    return (
      <Fragment>
        {popularList}
      </Fragment>
    );
  }
}

export default Popular;