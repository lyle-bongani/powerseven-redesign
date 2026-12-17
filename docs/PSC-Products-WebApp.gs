/**
 * PSC Products – Real-time fetch from Google Sheet
 * Active Deployment ("fix of fix", Version 8):
 * https://script.google.com/macros/s/AKfycbx6l-O8acpGCX4BmKXWI20fAgrx_dU-X9bFJjafBRE7Js7X8g_tlrd179M_H331ngM0xw/exec
 *
 * Sheet: https://docs.google.com/spreadsheets/d/1CrqM2RVBcTOEYwL4nXmtsEjIalLiNuZWVigaGOVp1A0/edit
 * Endpoints:
 *   GET                -> products tab JSON
 *   GET ?type=blog     -> blog tab JSON
 *   GET ?type=image&id=FILE_ID -> base64 data URI from Google Drive
 *   GET ?debug=headers -> header diagnostics
 *   POST ?category=... -> filtered products JSON
 */
const SHEET_ID = '1CrqM2RVBcTOEYwL4nXmtsEjIalLiNuZWVigaGOVp1A0';
const SHEET_NAME = 'products';
const BLOG_SHEET_NAME = 'blog';
