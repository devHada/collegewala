// src/pages/UniversityPortal.jsx
import React, { useState } from "react";
import DashboardShell from "../admin/DashboardShell.jsx";
import PageEditor from "../admin/PageEditor.jsx";
import PortalAuth from "../portal/PortalAuth.jsx";
import PortalOverview from "../portal/PortalOverview.jsx";
import PortalProfile from "../portal/PortalProfile.jsx";
import LogoUpload from "../portal/LogoUpload.jsx";
import PortalPhotos from "../portal/PortalPhotos.jsx";
import { useStore } from "../store.jsx";
import {
  getUniversitySession,
  updateUniversityRequest,
  signOutUniversity,
} from "../universityRequests.js";

const TABS = [
  ["overview", "Overview"],
  ["profile", "Profile"],
  ["page", "College page"],
  ["photos", "Campus photos"],
];

export default function UniversityPortal() {
  const { setUser } = useStore();
  const [university, setUniversity] = useState(() => getUniversitySession());
  const [authMode, setAuthMode] = useState("request");
  const [tab, setTab] = useState("overview");

  const update = (changes) =>
    setUniversity(updateUniversityRequest(university.id, changes));

  async function logout() {
    signOutUniversity();
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => {});
    setUser(null);
    setUniversity(null);
    setAuthMode("signin");
  }

  if (!university)
    return <PortalAuth initialMode={authMode} onSignIn={setUniversity} />;

  return (
    <DashboardShell
      title={university.name}
      subtitle="University portal"
      logo={university.logo}
      tabs={TABS}
      active={tab}
      onTab={setTab}
      onLogout={logout}
    >
      {tab === "overview" && (
        <PortalOverview university={university} onOpen={setTab} />
      )}
      {tab === "profile" && (
        <>
          <LogoUpload
            logo={university.logo}
            onSave={(logo) => update({ logo })}
          />
          <PortalProfile university={university} onSave={update} />
        </>
      )}
      {/* mounted rehta hai taaki tab badalne pe bhara hua data na ude */}
      <div hidden={tab !== "page"}>
        <PageEditor
          key={university.id}
          page={university.page}
          onSave={(page) => update({ page })}
        />
      </div>
      {tab === "photos" && (
        <PortalPhotos
          photos={university.photos || []}
          onSave={(photos) => update({ photos })}
        />
      )}
    </DashboardShell>
  );
}
