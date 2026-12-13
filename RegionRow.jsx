import { useState } from "react";

import { createPortal } from "react-dom";
import EditRegionTab from "./EditRegionTab.jsx";
import ViewRegionTab from "./ViewRegionTab.jsx";
import DeleteRegionTab from "./DeleteRegionTab.jsx";

function RegionRow({ singleItem, tab }) {
  //name, countries, pdMembers
  const [isEditVisible, setEditVisible] = useState(false);
  const [isViewVisible, setViewVisible] = useState(false);
  const [isDeleteVisible, setDeleteVisible] = useState(false);
    return (
    <div className="info-box">
      <div className="region-card-top">
        <div className="region-card-title">{singleItem.name}</div>
        <div className="region-stats-row">
          <div className="region-stat-item">
            <div className="region-stat-label">Countries</div>
            <div className="region-stat-value">{singleItem.totalCountries}</div>
          </div>
          <div className="region-stat-item">
            <div className="region-stat-label">PD Team Members</div>
            <div className="region-stat-value">{singleItem.totalPdMembers}</div>
          </div>
        </div>
      </div>

      <div className="region-card-actions">
        <div
          className="edit-btn"
          onClick={() => setEditVisible(true)}
        >
          ✎
        </div>
        {isEditVisible &&
          createPortal(
            <div className="modal-overlay" onClick={() => setEditVisible(false)}>
              <EditRegionTab setEditVisible={setEditVisible} singleItem={singleItem} />
            </div>,
            document.body
          )}

        <div
          className="view-btn"
          onClick={() => setViewVisible(true)}
        >
          👁
        </div>
        {isViewVisible &&
          createPortal(
            <div className="modal-overlay" onClick={() => setViewVisible(false)}>
              <ViewRegionTab setViewVisible={setViewVisible} singleItem={singleItem} />
            </div>,
            document.body
          )}

        <div
          className="del-btn"
          onClick={() => setDeleteVisible(true)}
        >
          🗑
        </div>
        {isDeleteVisible &&
          createPortal(
            <div className="modal-overlay" onClick={() => setDeleteVisible(false)}>
              <DeleteRegionTab setDeleteVisible={setDeleteVisible} singleItem={singleItem} />
            </div>,
            document.body
          )}
      </div>
    </div>
  );

}
export default RegionRow;