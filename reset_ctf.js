const fs = require('fs');
const path = require('path');

// Reset CTF Progress
function resetCTFProgress() {
  const flagsPath = path.join(__dirname, 'flags.json');

  const resetData = {
    "flags": {
      "node_access": "SECUREVAULT{n0d3_1nt3gr4t10n_1s_d4ng3r0us}",
      "context_bypass": "SECUREVAULT{c0nt3xt_1s0l4t10n_byp4ss3d}",
      "csp_missing": "SECUREVAULT{c0nt3nt_s3cur1ty_p0l1cy_m1ss1ng}",
      "remote_exec": "SECUREVAULT{r3m0t3_c0d3_3x3cut10n_4ch13v3d}",
      "file_access": "SECUREVAULT{f1l3_syst3m_4cc3ss_gr4nt3d}",
      "command_execution": "SECUREVAULT{c0mm4nd_3x3cut10n_3xpl01t3d}",
      "protocol_exploit": "SECUREVAULT{pr0t0c0l_h4ndl3r_3xpl01t3d}",
      "deserialization": "SECUREVAULT{d3s3r14l1z4t10n_4tt4ck_succ3ss}",
      "preload_injection": "SECUREVAULT{pr3l04d_1nj3ct10n_m4st3r3d}",
      "admin_access": "SECUREVAULT{4dm1n_4cc3ss_c0mpr0m1s3d}"
    },
    "scoring": {
      "node_access": 150,
      "context_bypass": 150,
      "csp_missing": 150,
      "remote_exec": 150,
      "file_access": 200,
      "command_execution": 200,
      "protocol_exploit": 200,
      "deserialization": 250,
      "preload_injection": 300,
      "admin_access": 300
    },
    "found_flags": [],
    "total_score": 0
  };

  try {
    fs.writeFileSync(flagsPath, JSON.stringify(resetData, null, 2));
    console.log('✅ CTF Progress Reset Successfully!');
    console.log('📊 All flags cleared, score reset to 0');
    console.log('🎯 Ready for new CTF session');
  } catch (error) {
    console.error('❌ Error resetting CTF progress:', error.message);
  }
}

// Run reset
resetCTFProgress();
