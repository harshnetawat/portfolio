const groups = [
  ["2", 20.1, 68.6],
  ["1", 28.6, 21.1],
  ["0", 19.9, 5.7],
  ["3", 31.3, 4.6],
] as const;
export function Segmentation() {
  return (
    <article className="work">
      <figure className="chart">
        <figcaption>Share of customers and spending</figcaption>
        <div className="legend">
          <b>Customers</b>
          <b>Spending</b>
        </div>
        {groups.map(([label, count, spend]) => (
          <div className="barRow" key={label}>
            <strong>Group {label}</strong>
            <div>
              {[count, spend].map((value, i) => (
                <div key={i}>
                  <i style={{ width: value + "%" }} />
                  <span className="sr-only">
                    {i ? "Spending" : "Customers"}
                  </span>
                  {value}%
                </div>
              ))}
            </div>
          </div>
        ))}
      </figure>
      <div>
        <small>Python / Retail analysis</small>
        <h3>Customer segmentation</h3>
        <p>
          One group of 874 customers accounted for 68.6% of recorded spending,
          even though it represented just 20.1% of the 4,338 customers.
        </p>
        <p>
          I used K-means to group customers by days since their last purchase,
          number of invoice lines and total spending. I excluded cancellations
          and lines with nonpositive prices or quantities.
        </p>
        <div className="actions">
          <a
            className="btn"
            href="https://github.com/harshnetawat/portfolio/blob/main/public/customer-segmentation.ipynb"
          >
            View notebook ↗
          </a>
          <a download href="/customer-segmentation.ipynb" className="line">
            Download .ipynb
          </a>
        </div>
      </div>
    </article>
  );
}
