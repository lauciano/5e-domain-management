package api

import (
	"5e-domain-management/internal/models"
	"5e-domain-management/internal/storage"
	"encoding/json"
	"net/http"
	"strings"
)

type Handler struct {
	Store *storage.FileStore
}

func NewHandler(store *storage.FileStore) *Handler {
	return &Handler{Store: store}
}

func (h *Handler) GetDomains(w http.ResponseWriter, r *http.Request) {
	domains, err := h.Store.GetAllDomains()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(domains)
}

func (h *Handler) SaveDomain(w http.ResponseWriter, r *http.Request) {
	var domain models.Domain
	if err := json.NewDecoder(r.Body).Decode(&domain); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	if err := h.Store.SaveDomain(domain); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(domain)
}

func (h *Handler) DeleteDomain(w http.ResponseWriter, r *http.Request) {
	// Path parsing: /api/domains/{filename}
	parts := strings.Split(r.URL.Path, "/")
	if len(parts) < 4 {
		http.Error(w, "invalid path", http.StatusBadRequest)
		return
	}
	filename := parts[3]

	if err := h.Store.DeleteDomain(filename); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	w.WriteHeader(http.StatusOK)
}
