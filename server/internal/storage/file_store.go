package storage

import (
	"5e-domain-management/internal/models"
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"time"
)

type FileStore struct {
	DataDir string
}

func NewFileStore(dataDir string) *FileStore {
	return &FileStore{DataDir: dataDir}
}

func (fs *FileStore) EnsureDir() error {
	return os.MkdirAll(fs.DataDir, 0755)
}

func (fs *FileStore) GetAllDomains() ([]models.Domain, error) {
	files, err := os.ReadDir(fs.DataDir)
	if err != nil {
		return nil, err
	}

	var domains []models.Domain
	for _, file := range files {
		if file.IsDir() || !strings.HasSuffix(file.Name(), ".json") || strings.Contains(file.Name(), "-deleted-") {
			continue
		}

		content, err := os.ReadFile(filepath.Join(fs.DataDir, file.Name()))
		if err != nil {
			continue // Skip unreadable files
		}

		var domain models.Domain
		if err := json.Unmarshal(content, &domain); err != nil {
			continue // Skip invalid JSON
		}
		domains = append(domains, domain)
	}

	return domains, nil
}

func (fs *FileStore) SaveDomain(domain models.Domain) error {
	filename := ToKebabCase(domain.Name) + ".json"
	path := filepath.Join(fs.DataDir, filename)

	data, err := json.MarshalIndent(domain, "", "  ")
	if err != nil {
		return err
	}

	return os.WriteFile(path, data, 0644)
}

func (fs *FileStore) DeleteDomain(filename string) error {
	// Security check to prevent directory traversal
	if strings.Contains(filename, "/") || strings.Contains(filename, "\\") {
		return fmt.Errorf("invalid filename")
	}

	oldPath := filepath.Join(fs.DataDir, filename)

	// Check if file exists
	if _, err := os.Stat(oldPath); os.IsNotExist(err) {
		return fmt.Errorf("file not found")
	}

	timestamp := time.Now().Format("2006-01-02-15-04-05")
	newFilename := strings.TrimSuffix(filename, ".json") + "-deleted-" + timestamp + ".json"
	newPath := filepath.Join(fs.DataDir, newFilename)

	return os.Rename(oldPath, newPath)
}

func ToKebabCase(s string) string {
	s = strings.ToLower(s)
	s = strings.ReplaceAll(s, " ", "-")
	// Remove non-alphanumeric characters except hyphens
	var result strings.Builder
	for _, r := range s {
		if (r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') || r == '-' {
			result.WriteRune(r)
		}
	}
	return result.String()
}
