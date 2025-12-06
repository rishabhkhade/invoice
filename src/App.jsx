import React from "react";
import "./App.scss";
import log_img from "./assets/jb.png";

function App() {
  const data = [
    { no: 1, product: "Sweater", qty: 10, price: 15 },
    { no: 2, product: "T-Shirt", qty: 5, price: 10 },
    { no: 3, product: "Hat", qty: 5, price: 10 },
    { no: 4, product: "Socks", qty: 5, price: 5 },
  ];

  return (
    <>
      <div className="invoice_main">
        <div className="invoice_wrap">
          <div class="logo_section">
            <img src={log_img} />
            <p>
              Tax Invoice/Bill of Supply/Cash Memo <br /> (Original for
              Recipient)
            </p>
          </div>

          <h2 className="invoice">Invoice</h2>

          <div className="invoice_no_parent">
            <div class="invoice_no">
              <h3>Invoice no. :</h3>
              <span>05943</span>
            </div>

            <div class="invoice_date">
              <h3>Invoice Date :</h3>
              <span>25/05/2026</span>
            </div>

            <div class="due_date">
              <h3>Invoice no. :</h3>
              <span>01/12/2025</span>
            </div>
          </div>

          <div class="company_bill_main">
            <div class="company_wrap">
              <div class="company_name">
                <h3>Jungleboosh</h3>
              </div>

              <div class="company_address">
                <h4>Address:</h4>
                <span>1452, tingre nagar, Pune</span>
              </div>

              <div class="company_name">
                <h4>City:</h4>
                <span>Pune</span>
              </div>

              <div class="company_name">
                <h4>Phone:</h4>
                <span>+91 8956987653</span>
              </div>

              <div class="company_name">
                <h4>Email:</h4>
                <span>info@gmail.com</span>
              </div>
            </div>
            <div class="bill_name">
              <div class="company_name">
                <h3>Billed To</h3>
              </div>

              <div class="company_address">
                <h4>Address:</h4>
                <span>1452, tingre nagar, Pune</span>
              </div>

              <div class="company_name">
                <h4>Client Name:</h4>
                <span>Ram Sharma</span>
              </div>

              <div class="company_name">
                <h4>Phone:</h4>
                <span>+91 8956987653</span>
              </div>

              <div class="company_name">
                <h4>Email:</h4>
                <span>info@gmail.com</span>
              </div>
            </div>
          </div>

          <div className="invoice-container">
            <table className="invoice-table">
              <thead>
                <tr>
                  <th>No.</th>
                  <th>Product/Service</th>
                  <th>Quantity</th>
                  <th>Unit Price</th>
                  <th>Total</th>
                </tr>
              </thead>

              <tbody>
                {data.map((item, i) => (
                  <tr key={i}>
                    <td>{item.no}</td>
                    <td>{item.product}</td>
                    <td>{item.qty}</td>
                    <td>${item.price.toFixed(2)}</td>
                    <td>${(item.qty * item.price).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* last section */}

          <h3>Payments Methods</h3>

          <div class="wrapper">
            <div className="pay_main">
              <div className="bank_name_wrap">
                <h4>Bank Name :</h4>
                <span>State Bank of India</span>
              </div>

              <div className="bank_name_wrap">
                <h4>Bank acc. no.:</h4>
                <span>State Bank of India</span>
              </div>

              <div className="bank_name_wrap">
                <h4>Payment Method :</h4>
                <span>Online /Cash</span>
              </div>

              <div className="bank_name_wrap">
                <h4>Bank :</h4>
                <span>State Bank of India</span>
              </div>
            </div>

            <div className="sub_total_main">
              <div className="sub_total">
                <h4>Sub total :</h4>
                <span>5200</span>
              </div>
              <div className="sub_total">
                <h4>Discount(10%) :</h4>
                <span>10</span>
              </div>
              <div className="sub_total">
                <h4>Tax (10%) :</h4>
                <span>24.75</span>
              </div>
              <div className="sub_total">
                <h4>Total Amount :</h4>
                <span>250000/-</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
