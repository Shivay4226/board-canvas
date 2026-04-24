'use client';

import { useState } from "react";
import styles from "./draw-editor.module.css";
import DrawBottomBar from "./DrawBottomBar";
import DrawCanvas from "./DrawCanvas";
import DrawContextToolbar from "./DrawContextToolbar";
import DrawPropertiesPanel from "./DrawPropertiesPanel";
import DrawStatusBar from "./DrawStatusBar";
import DrawTopbar from "./DrawTopbar";
import { useDrawEditor } from "./hooks/useDrawEditor";
import {
  exportCanvasAsPng,
  exportCanvasAsSvg,
  exportEditorStateAsJson,
} from "./services/export";

export default function DrawEditor() {
  const editor = useDrawEditor();
  const [shapeMenuAnchor, setShapeMenuAnchor] = useState(null);

  const handleShapeMenuToggle = (anchor = "bottom", nextValue) => {
    setShapeMenuAnchor((current) => {
      if (nextValue === false) return null;
      if (typeof nextValue === "boolean") return nextValue ? anchor : null;
      return current === anchor ? null : anchor;
    });
  };

  const handleShapeSelect = (shapeType) => {
    editor.setCurrentShapeType(shapeType);
    editor.setActiveTool("shape");
    setShapeMenuAnchor(null);
  };

  const handleExportJson = () => {
    exportEditorStateAsJson({
      shapes: editor.shapes,
      viewport: editor.viewport,
    });
  };

  const handleExportSvg = () => {
    exportCanvasAsSvg(editor.canvasRef.current);
  };

  const handleExportPng = async () => {
    await exportCanvasAsPng(editor.canvasRef.current);
  };

  return (
    <div className={styles.editorShell}>
      <DrawTopbar
        onExportJson={handleExportJson}
        onExportPng={handleExportPng}
        onExportSvg={handleExportSvg}
      />

      <main className={styles.canvasArea}>
        <DrawCanvas
          buildDrawPath={editor.buildDrawPath}
          canvasRef={editor.canvasRef}
          commitTextEdit={editor.commitTextEdit}
          currentColor={editor.currentColor}
          draftText={editor.draftText}
          editingText={editor.editingText}
          handleCanvasDoubleClick={editor.handleCanvasDoubleClick}
          handleCanvasDragOver={editor.handleCanvasDragOver}
          handleCanvasDrop={editor.handleCanvasDrop}
          handleCanvasPointerDown={editor.handleCanvasPointerDown}
          handleCanvasPointerMove={editor.handleCanvasPointerMove}
          handleCanvasPointerUp={editor.handleCanvasPointerUp}
          handleWheel={editor.handleWheel}
          selectedBounds={editor.selectedBounds}
          setDraftText={editor.setDraftText}
          setEditingText={editor.setEditingText}
          shapes={editor.shapes}
          triggerMediaPicker={editor.triggerMediaPicker}
          viewport={editor.viewport}
        />

        <DrawContextToolbar
          deleteShape={editor.deleteShape}
          duplicateSelectedShape={editor.duplicateSelectedShape}
          moveSelectedShapeLayer={editor.moveSelectedShapeLayer}
          selectedBounds={editor.selectedBounds}
          selectedId={editor.selectedId}
          viewport={editor.viewport}
        />

        <DrawPropertiesPanel
          activeTool={editor.activeTool}
          applyStylesToSelected={editor.applyStylesToSelected}
          createMediaShape={editor.createMediaShape}
          currentAlign={editor.currentAlign}
          currentColor={editor.currentColor}
          currentDash={editor.currentDash}
          currentFill={editor.currentFill}
          currentFont={editor.currentFont}
          currentShapeType={editor.currentShapeType}
          currentStrokeWidth={editor.currentStrokeWidth}
          imageInputRef={editor.imageInputRef}
          isShapeMenuOpen={shapeMenuAnchor === "panel"}
          onShapeMenuToggle={handleShapeMenuToggle}
          onShapeSelect={handleShapeSelect}
          selectedShape={editor.selectedShape}
          setCurrentAlign={editor.setCurrentAlign}
          setCurrentColor={editor.setCurrentColor}
          setCurrentDash={editor.setCurrentDash}
          setCurrentFill={editor.setCurrentFill}
          setCurrentFont={editor.setCurrentFont}
          setCurrentShapeType={editor.setCurrentShapeType}
          setCurrentStrokeWidth={editor.setCurrentStrokeWidth}
          triggerMediaPicker={editor.triggerMediaPicker}
        />

        <DrawBottomBar
          activeTool={editor.activeTool}
          beginTextEdit={editor.beginTextEdit}
          currentShapeType={editor.currentShapeType}
          deleteShape={editor.deleteShape}
          duplicateSelectedShape={editor.duplicateSelectedShape}
          handleRedo={editor.handleRedo}
          handleUndo={editor.handleUndo}
          currentColor={editor.currentColor}
          isSpacePanning={editor.isSpacePanning}
          isShapeMenuOpen={shapeMenuAnchor === "bottom"}
          onShapeMenuToggle={handleShapeMenuToggle}
          onShapeSelect={handleShapeSelect}
          selectedId={editor.selectedId}
          selectedShape={editor.selectedShape}
          setActiveTool={editor.setActiveTool}
          triggerMediaPicker={editor.triggerMediaPicker}
        />

        <DrawStatusBar
          setZoom={editor.setZoom}
          viewport={editor.viewport}
        />
      </main>
    </div>
  );
}
