    exportDiplomaPNG(hero, theme) {
      const canvas = document.createElement("canvas");
      canvas.width = 1400;
      canvas.height = 980;
      const ctx = canvas.getContext("2d");

      // Background
      ctx.fillStyle = theme.bg;
      ctx.fillRect(0, 0, 1400, 980);

      // Outer decorative border
      ctx.strokeStyle = theme.border;
      ctx.lineWidth = 22;
      ctx.strokeRect(28, 28, 1344, 924);

      ctx.strokeStyle = "#fbbf24";
      ctx.lineWidth = 6;
      ctx.setLineDash([18, 10]);
      ctx.strokeRect(56, 56, 1288, 868);
      ctx.setLineDash([]);

      // Header date
      ctx.fillStyle = theme.accent;
      ctx.font = "bold 28px 'Noto Sans Georgian', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("30 \u10DC\u10dd\u10d4\u10db\u10d1\u10d4\u10e0\u10d8 \u2022 \u10d9\u10dd\u10db\u10de\u10d8\u10e3\u10e2\u10d4\u10e0\u10e3\u10da\u10d8 \u10e3\u10e1\u10d0\u10e4\u10e0\u10d7\u10ee\u10dd\u10d4\u10d1\u10d8\u10e1 \u10e1\u10d0\u10d4\u10e0\u10d7\u10d0\u10e8\u10dd\u10e0\u10d8\u10e1\u10dd \u10d3\u10d2\u10d4", 700, 135);

      // Title
      ctx.fillStyle = "#0f172a";
      ctx.font = "900 60px 'Noto Sans Georgian', sans-serif";
      ctx.fillText("\u10d9\u10d8\u10d1\u10d4\u10e0\u10d2\u10db\u10d8\u10e0\u10d8\u10e1 \u10d3\u10d8\u10de\u10da\u10dd\u10db\u10d8", 700, 220);

      // Subtitle
      ctx.fillStyle = "#334155";
      ctx.font = "600 29px 'Noto Sans Georgian', sans-serif";
      ctx.fillText("\u10d4\u10e1 \u10e1\u10d0\u10de\u10d0\u10e2\u10d8\u10dd \u10d3\u10d8\u10de\u10da\u10dd\u10db\u10d8 \u10d2\u10d0\u10d3\u10d0\u10d4\u10ea\u10d4\u10db\u10d0 \u10de\u10d0\u10e2\u10d0\u10e0\u10d0 \u10d8\u10dc\u10e2\u10d4\u10e0\u10dc\u10d4\u10e2\u10d8\u10e1 \u10db\u10ea\u10d5\u10d4\u10da\u10e1:", 700, 300);

      // Hero badge pill
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = theme.border;
      ctx.lineWidth = 6;
      const rx = 300, ry = 338, rw = 800, rh = 112, rr = 36;
      ctx.beginPath();
      ctx.moveTo(rx + rr, ry);
      ctx.arcTo(rx + rw, ry, rx + rw, ry + rh, rr);
      ctx.arcTo(rx + rw, ry + rh, rx, ry + rh, rr);
      ctx.arcTo(rx, ry + rh, rx, ry, rr);
      ctx.arcTo(rx, ry, rx + rw, ry, rr);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      const cleanName = this.playerName.trim();
      const displayRecipient = cleanName
        ? hero.icon + " " + cleanName
        : hero.icon + " " + hero.label;

      ctx.fillStyle = theme.accent;
      ctx.font = "900 48px 'Noto Sans Georgian', sans-serif";
      ctx.fillText(displayRecipient, 700, 412);

      if (cleanName) {
        ctx.fillStyle = "#475569";
        ctx.font = "700 24px 'Noto Sans Georgian', sans-serif";
        ctx.fillText("\u10ec\u10dd\u10d3\u10d4\u10d1\u10d0: " + hero.label, 700, 468);
      }

      // Description lines
      ctx.fillStyle = "#1e293b";
      ctx.font = "600 27px 'Noto Sans Georgian', sans-serif";
      const descY = cleanName ? 530 : 510;
      ctx.fillText("\u10ec\u10d0\u10e0\u10db\u10d0\u10e2\u10d4\u10d1\u10d8\u10d7 \u10d3\u10d0\u10d0\u10e1\u10e0\u10e3\u10da\u10d0 \u10d7\u10d0\u10db\u10d0\u10e8\u10d8\u10e1 5-\u10d5\u10d4 \u10d4\u10e2\u10d0\u10de\u10d8,", 700, descY);
      ctx.fillText("\u10d8\u10ea\u10d8\u10e1 \u10eb\u10da\u10d8\u10d4\u10e0\u10d8 \u10de\u10d0\u10e0\u10dd\u10da\u10d8\u10e1 \u10e8\u10d4\u10e5\u10db\u10dc\u10d0, \u10ea\u10dc\u10dd\u10d1\u10e1 \u10ea\u10d8\u10e4\u10e0\u10e3\u10da \u10db\u10dd\u10dc\u10e1\u10e2\u10e0\u10d4\u10d1\u10e1", 700, descY + 46);
      ctx.fillText("\u10d3\u10d0 \u10d8\u10ea\u10d0\u10d5\u10e1 \u10e3\u10e1\u10d0\u10e4\u10e0\u10d7\u10ee\u10dd \u10d8\u10dc\u10e2\u10d4\u10e0\u10dc\u10d4\u10e2\u10d8\u10e1 \u10ec\u10d4\u10e1\u10d4\u10d1\u10e1!", 700, descY + 92);

      // Teacher
      ctx.fillStyle = "#1e293b";
      ctx.font = "bold 29px 'Noto Sans Georgian', sans-serif";
      ctx.fillText("\u10db\u10d0\u10e1\u10ec\u10d0\u10d5\u10da\u10d4\u10d1\u10d4\u10da\u10d8: \u10e1\u10dd\u10e4\u10d8\u10dd \u10e8\u10d4\u10dc\u10d2\u10d4\u10da\u10d8\u10d0", 700, descY + 155);

      // Stars
      ctx.fillStyle = "#f59e0b";
      ctx.font = "bold 42px sans-serif";
      ctx.fillText("\u2B50 \u2B50 \u2B50 \u2B50 \u2B50", 700, descY + 220);

      ctx.fillStyle = "#0f172a";
      ctx.font = "bold 25px 'Noto Sans Georgian', sans-serif";
      ctx.fillText("\u10e8\u10d4\u10d2\u10e0\u10dd\u10d5\u10d4\u10d1\u10e3\u10da\u10d8 \u10d5\u10d0\u10e0\u10e1\u10d9\u10d5\u10da\u10d0\u10d5\u10d4\u10d1\u10d8: " + this.stars + "   \u2022   \u10db\u10e0\u10ea\u10d4\u10d5\u10d4\u10da\u10d8: \u10e0\u10dd\u10d1\u10dd\u10e2\u10d8 \u10d1\u10d8\u10e2\u10dd", 700, descY + 268);

      ctx.fillStyle = theme.accent;
      ctx.font = "bold 21px 'Noto Sans Georgian', sans-serif";
      ctx.fillText("30 \u10dc\u10dd\u10d4\u10db\u10d1\u10d4\u10e0\u10d8 — \u10d9\u10d8\u10d1\u10d4\u10e0\u10e3\u10e1\u10d0\u10e4\u10e0\u10d7\u10ee\u10dd\u10d4\u10d1\u10d8\u10e1 \u10e1\u10d0\u10d4\u10e0\u10d7\u10d0\u10e8\u10dd\u10e0\u10d8\u10e1\u10dd \u10d3\u10d2\u10d4", 700, descY + 308);

      const url = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = url;
      a.download = "kibergmiris-diplomi.png";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  }

  window.CyberGame = new CyberGuardianGame();
})();
