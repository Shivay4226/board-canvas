'use client';

import { useState } from "react";
import Link from "next/link";
import { Button, Chip, Menu, MenuItem, ListItemIcon, ListItemText } from "@mui/material";
import { Download, FileImage, FileJson, FileType2, MoreVertical, Share2 } from "lucide-react";
import styles from "./draw-editor.module.css";

export default function DrawTopbar({ onExportJson, onExportPng, onExportSvg }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const isOpen = Boolean(anchorEl);

  const handleClose = () => setAnchorEl(null);

  return (
    <header className={styles.topbar}>
      <div className={styles.brandArea}>
        <div className={styles.logoTile}>t</div>
        <div className={styles.logoText}>SketchFlow</div>
        <button className={styles.iconButton} aria-label="More options">
          <MoreVertical size={16} />
        </button>
      </div>

      <div className={styles.topbarCenter}>
        <Chip
          size="small"
          label="Infinite canvas"
          className={styles.topbarChip}
        />
      </div>

      <div className={styles.topbarActions}>
        <Link className={styles.backLink} href="/">
          Home
        </Link>
        <button className={styles.iconButton} aria-label="Share options">
          <Share2 size={16} />
        </button>
        <Button
          variant="contained"
          className={styles.exportButton}
          disableElevation
          startIcon={<Download size={16} />}
          onClick={(event) => setAnchorEl(event.currentTarget)}
        >
          Export
        </Button>
        <Menu
          anchorEl={anchorEl}
          open={isOpen}
          onClose={handleClose}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
        >
          <MenuItem
            onClick={() => {
              handleClose();
              onExportPng();
            }}
          >
            <ListItemIcon>
              <FileImage size={16} />
            </ListItemIcon>
            <ListItemText>Export PNG</ListItemText>
          </MenuItem>
          <MenuItem
            onClick={() => {
              handleClose();
              onExportSvg();
            }}
          >
            <ListItemIcon>
              <FileType2 size={16} />
            </ListItemIcon>
            <ListItemText>Export SVG</ListItemText>
          </MenuItem>
          <MenuItem
            onClick={() => {
              handleClose();
              onExportJson();
            }}
          >
            <ListItemIcon>
              <FileJson size={16} />
            </ListItemIcon>
            <ListItemText>Export JSON</ListItemText>
          </MenuItem>
        </Menu>
      </div>
    </header>
  );
}
