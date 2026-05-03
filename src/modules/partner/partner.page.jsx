import React, { useMemo, useState } from "react";
import { Icon } from "../../shared/components/Icon";

const FILTERS = {
  country: ["Tất cả quốc gia", "Hoa Kỳ", "Đức", "Nhật Bản", "Thụy Điển", "Anh", "Hà Lan", "Hàn Quốc", "Pháp", "Đài Loan"],
  sector: ["Tất cả lĩnh vực", "Điện tử - Bán dẫn", "Ô tô - Cơ khí", "Công nghệ thông tin", "Thực phẩm - Nông nghiệp", "Sản xuất công nghiệp", "Hàng không - Vũ trụ"],
  stage: ["Tất cả giai đoạn", "Xin cấp phép", "Đang đánh giá", "Khảo sát thực địa", "Đầu tư", "Thành công", "Đã liên hệ", "Thất bại", "Mới"],
  pageSize: [5, 10, 15],
};

const STAGE_META = {
  "Xin cấp phép": "partner-stage partner-stage--permit",
  "Đang đánh giá": "partner-stage partner-stage--review",
  "Khảo sát thực địa": "partner-stage partner-stage--survey",
  "Đầu tư": "partner-stage partner-stage--investment",
  "Thành công": "partner-stage partner-stage--success",
  "Đã liên hệ": "partner-stage partner-stage--contacted",
  "Thất bại": "partner-stage partner-stage--failed",
  Mới: "partner-stage partner-stage--new",
};

const PARTNERS = [
  {
    id: 1,
    name: "Intel Vietnam Technology",
    country: "Hoa Kỳ",
    sector: "Điện tử - Bán dẫn",
    stage: "Xin cấp phép",
    website: "https://www.intel.com",
    email: "contact@intel.com",
    address: "2200 Mission College Blvd, Santa Clara, California, USA",
    contactName: "Pat Gelsinger",
    contactEmail: "pat.gelsinger@intel.com",
    contactPhone: "0987001001",
    relatedDelegations: [
      { id: "DL-01", title: "Intel Corporation - Dự án nhà máy chip bán dẫn", dateRange: "10/01/2026 - 15/01/2026", department: "Sở KH&ĐT", stage: "Xin cấp phép" },
      { id: "DL-02", title: "Intel Vietnam Technology - Khảo sát hạ tầng kỹ thuật", dateRange: "02/08/2025 - 04/08/2025", department: "Sở TT&TT", stage: "Đã liên hệ" },
    ],
  },
  {
    id: 2,
    name: "Bosch Automotive Vietnam",
    country: "Đức",
    sector: "Ô tô - Cơ khí",
    stage: "Đang đánh giá",
    website: "https://www.bosch.com",
    email: "contact@bosch.com",
    address: "Robert-Bosch-Platz 1, Gerlingen-Schillerhöhe, Germany",
    contactName: "Stefan Hartung",
    contactEmail: "stefan.hartung@bosch.com",
    contactPhone: "0987001002",
    relatedDelegations: [
      { id: "DL-03", title: "Bosch Group - Trung tâm R&D công nghệ ô tô", dateRange: "05/03/2026 - 07/03/2026", department: "Sở KH&ĐT", stage: "Đang đánh giá" },
    ],
  },
  {
    id: 3,
    name: "Toyota Motor Vietnam",
    country: "Nhật Bản",
    sector: "Ô tô - Cơ khí",
    stage: "Khảo sát thực địa",
    website: "https://www.toyota-global.com",
    email: "contact@toyota.com",
    address: "Toyota City, Aichi Prefecture, Japan",
    contactName: "Koji Sato",
    contactEmail: "koji.sato@toyota.com",
    contactPhone: "0987001003",
    relatedDelegations: [
      { id: "DL-04", title: "Toyota Motor - Khảo sát nhà máy sản xuất xe điện", dateRange: "10/12/2025 - 15/12/2025", department: "Sở Công Thương", stage: "Khảo sát thực địa" },
      { id: "DL-05", title: "Toyota Motor - Rà soát chuỗi cung ứng", dateRange: "09/09/2025 - 10/09/2025", department: "Sở Công Thương", stage: "Đã liên hệ" },
    ],
  },
  {
    id: 4,
    name: "Panasonic Industrial Vietnam",
    country: "Nhật Bản",
    sector: "Điện tử - Bán dẫn",
    stage: "Đầu tư",
    website: "https://www.panasonic.com",
    email: "contact@panasonic.com",
    address: "Kadoma, Osaka, Japan",
    contactName: "Yuki Kusumi",
    contactEmail: "yuki.kusumi@panasonic.com",
    contactPhone: "0987001004",
    relatedDelegations: [
      { id: "DL-06", title: "Panasonic Industrial Vietnam - Mở rộng dây chuyền", dateRange: "01/04/2025 - 03/04/2025", department: "Sở KH&ĐT", stage: "Đầu tư" },
    ],
  },
  {
    id: 5,
    name: "Microsoft Vietnam Cloud Center",
    country: "Hoa Kỳ",
    sector: "Công nghệ thông tin",
    stage: "Thành công",
    website: "https://www.microsoft.com",
    email: "contact@microsoft.com",
    address: "Redmond, Washington, USA",
    contactName: "Satya Nadella",
    contactEmail: "satya.nadella@microsoft.com",
    contactPhone: "0987001005",
    relatedDelegations: [
      { id: "DL-07", title: "Microsoft Vietnam Cloud Center - Hạ tầng số", dateRange: "14/07/2025 - 16/07/2025", department: "Sở TT&TT", stage: "Thành công" },
    ],
  },
  {
    id: 6,
    name: "IKEA Supply Chain Vietnam",
    country: "Thụy Điển",
    sector: "Thực phẩm - Nông nghiệp",
    stage: "Đã liên hệ",
    website: "https://www.ikea.com",
    email: "contact@ikea.com",
    address: "Malmö, Sweden",
    contactName: "Jesper Brodin",
    contactEmail: "jesper.brodin@ikea.com",
    contactPhone: "0987001006",
    relatedDelegations: [
      { id: "DL-08", title: "IKEA Supply Chain - Chuỗi cung ứng gỗ", dateRange: "11/06/2025 - 13/06/2025", department: "Sở NN&PTNT", stage: "Đã liên hệ" },
    ],
  },
  {
    id: 7,
    name: "Dyson Manufacturing Asia",
    country: "Anh",
    sector: "Sản xuất công nghiệp",
    stage: "Thất bại",
    website: "https://www.dyson.com",
    email: "contact@dyson.com",
    address: "Wiltshire, United Kingdom",
    contactName: "Hanno Kirner",
    contactEmail: "hanno.kirner@dyson.com",
    contactPhone: "0987001007",
    relatedDelegations: [
      { id: "DL-09", title: "Dyson Manufacturing Asia - Nhà máy thiết bị gia dụng", dateRange: "04/02/2025 - 05/02/2025", department: "Sở Công Thương", stage: "Thất bại" },
    ],
  },
  {
    id: 8,
    name: "Unilever Production Expansion",
    country: "Hà Lan",
    sector: "Thực phẩm - Nông nghiệp",
    stage: "Thất bại",
    website: "https://www.unilever.com",
    email: "contact@unilever.com",
    address: "Rotterdam, Netherlands",
    contactName: "Hein Schumacher",
    contactEmail: "hein.schumacher@unilever.com",
    contactPhone: "0987001008",
    relatedDelegations: [
      { id: "DL-10", title: "Unilever Production Expansion - Chuỗi thực phẩm", dateRange: "20/01/2025 - 21/01/2025", department: "Sở NN&PTNT", stage: "Thất bại" },
    ],
  },
  {
    id: 9,
    name: "Hyundai Heavy Industries",
    country: "Hàn Quốc",
    sector: "Sản xuất công nghiệp",
    stage: "Mới",
    website: "https://www.hhi.co.kr",
    email: "contact@hhi.co.kr",
    address: "Ulsan, South Korea",
    contactName: "Han Young-seok",
    contactEmail: "han.youngseok@hhi.co.kr",
    contactPhone: "0987001009",
    relatedDelegations: [
      { id: "DL-11", title: "Hyundai Heavy Industries - Cơ khí biển", dateRange: "09/04/2026 - 11/04/2026", department: "Sở Công Thương", stage: "Mới" },
    ],
  },
  {
    id: 10,
    name: "Foxconn Technology Group",
    country: "Đài Loan",
    sector: "Điện tử - Bán dẫn",
    stage: "Đang đánh giá",
    website: "https://www.foxconn.com",
    email: "contact@foxconn.com",
    address: "Tucheng District, New Taipei City, Taiwan",
    contactName: "Terry Gou",
    contactEmail: "terry.gou@foxconn.com",
    contactPhone: "0987036864",
    relatedDelegations: [
      { id: "DL-12", title: "Tập đoàn ABC – Khảo sát đầu tư KCN", dateRange: "15/02/2026 - 18/02/2026", department: "Sở KH&ĐT", stage: "Đang đánh giá" },
      { id: "DL-13", title: "Samsung Electronics – Mở rộng nhà máy sản xuất", dateRange: "05/03/2026 - 07/03/2026", department: "Sở KH&ĐT", stage: "Khảo sát thực địa" },
      { id: "DL-14", title: "Tập đoàn ABC – Khảo sát đầu tư KCN", dateRange: "10/11/2025 - 12/11/2025", department: "Sở Giáo dục và Đào tạo", stage: "Đầu tư" },
      { id: "DL-15", title: "Samsung Electronics – Mở rộng nhà máy sản xuất", dateRange: "05/03/2026 - 07/03/2026", department: "Sở KH&ĐT", stage: "Đã liên hệ" },
      { id: "DL-16", title: "Tập đoàn ABC – Khảo sát đầu tư KCN", dateRange: "10/11/2025 - 12/11/2025", department: "Sở Giáo dục và Đào tạo", stage: "Đã liên hệ" },
    ],
  },
];

function PartnerRow({ item, onOpen }) {
  return (
    <tr className="partner-table__row" onClick={() => onOpen(item)} onKeyDown={(event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onOpen(item);
      }
    }} tabIndex={0}>
      <td>
        <div className="partner-table__name-cell">
          <div className="partner-table__icon-wrap">
            <Icon name="briefcase" className="partner-table__icon" />
          </div>
          <span className="partner-table__name">{item.name}</span>
        </div>
      </td>
      <td className="partner-table__country">{item.country}</td>
      <td className="partner-table__sector">{item.sector}</td>
      <td>
        <span className={STAGE_META[item.stage]}>{item.stage}</span>
      </td>
    </tr>
  );
}

function PartnerInfoTab({ item }) {
  return (
    <div className="partner-detail-stack">
      <section className="partner-detail-card">
        <h2>Thông tin doanh nghiệp</h2>
        <div className="partner-detail-info-grid">
          <div className="partner-detail-field">
            <span>Tên đối tác</span>
            <strong>{item.name}</strong>
          </div>
          <div className="partner-detail-field">
            <span>Quốc gia</span>
            <strong>{`📍 ${item.country}`}</strong>
          </div>
          <div className="partner-detail-field">
            <span>Lĩnh vực</span>
            <strong>{item.sector}</strong>
          </div>
          <div className="partner-detail-field">
            <span>Website</span>
            <a href={item.website} target="_blank" rel="noreferrer">
              <span>{item.website}</span>
              <Icon name="login" className="partner-detail-field__link-icon" />
            </a>
          </div>
          <div className="partner-detail-field">
            <span>Email</span>
            <div className="partner-detail-field__value">
              <Icon name="mail" className="partner-detail-field__icon" />
              <strong>{item.email}</strong>
            </div>
          </div>
          <div className="partner-detail-field partner-detail-field--full">
            <span>Địa chỉ</span>
            <div className="partner-detail-field__value">
              <Icon name="map-pin" className="partner-detail-field__icon" />
              <strong>{item.address}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="partner-detail-card">
        <h2>Người liên hệ</h2>
        <div className="partner-detail-contact">
          <div className="partner-detail-field">
            <span>Tên</span>
            <div className="partner-detail-field__value">
              <Icon name="user-round" className="partner-detail-field__icon" />
              <strong>{item.contactName}</strong>
            </div>
          </div>
          <div className="partner-detail-field">
            <span>Email</span>
            <div className="partner-detail-field__value">
              <Icon name="mail" className="partner-detail-field__icon" />
              <strong>{item.contactEmail}</strong>
            </div>
          </div>
          <div className="partner-detail-field">
            <span>Điện thoại</span>
            <div className="partner-detail-field__value">
              <Icon name="bell" className="partner-detail-field__icon" />
              <strong>{item.contactPhone}</strong>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function PartnerDelegationCard({ item }) {
  return (
    <article className="partner-related-card">
      <div className="partner-related-card__top">
        <h3>{item.title}</h3>
        <span className={STAGE_META[item.stage]}>{item.stage}</span>
      </div>
      <div className="partner-related-card__meta">
        <span>
          <Icon name="calendar" className="partner-related-card__icon" />
          {item.dateRange}
        </span>
        <span>{item.department}</span>
      </div>
    </article>
  );
}

function PartnerDelegationTab({ item, pageSize, setPageSize }) {
  return (
    <>
      <section className="partner-detail-card partner-detail-card--delegations">
        <h2>{`Đoàn liên quan (${item.relatedDelegations.length})`}</h2>
        <div className="partner-related-list">
          {item.relatedDelegations.slice(0, pageSize).map((delegation) => (
            <PartnerDelegationCard key={delegation.id} item={delegation} />
          ))}
        </div>
      </section>

      <div className="partner-page__footer partner-page__footer--detail">
        <div className="partner-page__page-size">
          <span>Hiển thị</span>
          <label className="partner-page__page-size-select">
            <select value={pageSize} onChange={(event) => setPageSize(Number(event.target.value))}>
              {FILTERS.pageSize.map((size) => <option key={size} value={size}>{size}</option>)}
            </select>
            <Icon name="chevron-down" className="partner-page__page-size-icon" />
          </label>
          <span>mục</span>
        </div>

        <div className="partner-page__pagination">
          <button className="partner-page__pagination-nav" type="button" disabled>
            <Icon name="arrow-left" className="partner-page__pagination-icon" />
            <span>Trước</span>
          </button>
          <button className="partner-page__pagination-page partner-page__pagination-page--active" type="button">1</button>
          <button className="partner-page__pagination-page" type="button">2</button>
          <button className="partner-page__pagination-page" type="button">3</button>
          <button className="partner-page__pagination-nav" type="button">
            <span>Sau</span>
            <Icon name="chevron-right" className="partner-page__pagination-icon" />
          </button>
        </div>

        <div className="partner-page__total">{`Tổng: ${item.relatedDelegations.length} mục`}</div>
      </div>
    </>
  );
}

function PartnerDetailView({ item, activeTab, onChangeTab, onBack, pageSize, setPageSize }) {
  return (
    <main className="partner-detail-page">
      <section className="partner-detail-header">
        <button className="partner-detail-back" type="button" onClick={onBack}>
          <Icon name="arrow-left" className="partner-detail-back__icon" />
          <span>Quay lại</span>
        </button>

        <div className="partner-detail-title">
          <div className="partner-detail-title__icon-wrap">
            <Icon name="briefcase" className="partner-detail-title__icon" />
          </div>
          <h1>{item.name}</h1>
        </div>
      </section>

      <section className="partner-detail-body">
        <div className="partner-detail-tabs" role="tablist" aria-label="Chi tiết đối tác">
          <button className={`partner-detail-tabs__item${activeTab === "info" ? " partner-detail-tabs__item--active" : ""}`} type="button" onClick={() => onChangeTab("info")}>
            Thông tin
          </button>
          <button className={`partner-detail-tabs__item${activeTab === "delegations" ? " partner-detail-tabs__item--active" : ""}`} type="button" onClick={() => onChangeTab("delegations")}>
            Đoàn đã tham gia
          </button>
        </div>

        {activeTab === "info" ? <PartnerInfoTab item={item} /> : null}
        {activeTab === "delegations" ? <PartnerDelegationTab item={item} pageSize={pageSize} setPageSize={setPageSize} /> : null}
      </section>
    </main>
  );
}

export function PartnerPage() {
  const [countryFilter, setCountryFilter] = useState(FILTERS.country[0]);
  const [sectorFilter, setSectorFilter] = useState(FILTERS.sector[0]);
  const [stageFilter, setStageFilter] = useState(FILTERS.stage[0]);
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPartner, setSelectedPartner] = useState(null);
  const [activeTab, setActiveTab] = useState("info");
  const [detailPageSize, setDetailPageSize] = useState(5);

  const filteredPartners = useMemo(() => {
    return PARTNERS.filter((item) => {
      const matchesCountry = countryFilter === FILTERS.country[0] || item.country === countryFilter;
      const matchesSector = sectorFilter === FILTERS.sector[0] || item.sector === sectorFilter;
      const matchesStage = stageFilter === FILTERS.stage[0] || item.stage === stageFilter;
      return matchesCountry && matchesSector && matchesStage;
    });
  }, [countryFilter, sectorFilter, stageFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredPartners.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const pagedPartners = filteredPartners.slice((safePage - 1) * pageSize, safePage * pageSize);

  const resetPage = () => setCurrentPage(1);

  const handleOpenPartner = (item) => {
    setSelectedPartner(item);
    setActiveTab("info");
    setDetailPageSize(5);
  };

  if (selectedPartner) {
    return <PartnerDetailView item={selectedPartner} activeTab={activeTab} onChangeTab={setActiveTab} onBack={() => setSelectedPartner(null)} pageSize={detailPageSize} setPageSize={setDetailPageSize} />;
  }

  return (
    <main className="partner-page">
      <section className="partner-page__header">
        <div className="partner-page__title-wrap">
          <h1>Đối tác</h1>
          <p>Quản lý thông tin và theo dõi quan hệ đối tác</p>
        </div>

        <div className="partner-page__filters">
          <label className="partner-page__filter partner-page__filter--country">
            <select value={countryFilter} onChange={(event) => { setCountryFilter(event.target.value); resetPage(); }}>
              {FILTERS.country.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
            <Icon name="chevron-down" className="partner-page__filter-icon" />
          </label>

          <label className="partner-page__filter partner-page__filter--sector">
            <select value={sectorFilter} onChange={(event) => { setSectorFilter(event.target.value); resetPage(); }}>
              {FILTERS.sector.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
            <Icon name="chevron-down" className="partner-page__filter-icon" />
          </label>

          <label className="partner-page__filter partner-page__filter--stage">
            <select value={stageFilter} onChange={(event) => { setStageFilter(event.target.value); resetPage(); }}>
              {FILTERS.stage.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
            <Icon name="chevron-down" className="partner-page__filter-icon" />
          </label>
        </div>
      </section>

      <section className="partner-table-wrap">
        <table className="partner-table">
          <thead>
            <tr>
              <th>Tên đối tác</th>
              <th>Quốc gia</th>
              <th>Lĩnh vực</th>
              <th>Giai đoạn xúc tiến</th>
            </tr>
          </thead>
          <tbody>
            {pagedPartners.map((item) => <PartnerRow key={item.id} item={item} onOpen={handleOpenPartner} />)}
          </tbody>
        </table>
      </section>

      <div className="partner-page__footer">
        <div className="partner-page__page-size">
          <span>Hiển thị</span>
          <label className="partner-page__page-size-select">
            <select value={pageSize} onChange={(event) => { setPageSize(Number(event.target.value)); resetPage(); }}>
              {FILTERS.pageSize.map((size) => <option key={size} value={size}>{size}</option>)}
            </select>
            <Icon name="chevron-down" className="partner-page__page-size-icon" />
          </label>
          <span>mục</span>
        </div>

        <div className="partner-page__pagination">
          <button className="partner-page__pagination-nav" type="button" disabled={safePage === 1} onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}>
            <Icon name="arrow-left" className="partner-page__pagination-icon" />
            <span>Trước</span>
          </button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
            <button key={page} className={`partner-page__pagination-page${page === safePage ? " partner-page__pagination-page--active" : ""}`} type="button" onClick={() => setCurrentPage(page)}>
              {page}
            </button>
          ))}

          <button className="partner-page__pagination-nav" type="button" disabled={safePage === totalPages} onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}>
            <span>Sau</span>
            <Icon name="chevron-right" className="partner-page__pagination-icon" />
          </button>
        </div>

        <div className="partner-page__total">{`Tổng: ${filteredPartners.length} mục`}</div>
      </div>
    </main>
  );
}
