package models

type BuildingCategory string

const (
	CategoryBasic     BuildingCategory = "basic"
	CategoryAdvanced  BuildingCategory = "advanced"
	CategorySpecialty BuildingCategory = "specialty"
)

type DomainBuilding struct {
	BuildingID string `json:"buildingId"`
	Count      int    `json:"count"`
}

type CouncilMember struct {
	ID              string  `json:"id"`
	Name            string  `json:"name"`
	Species         string  `json:"species"`
	Role            string  `json:"role"`
	AbilityModifier int     `json:"abilityModifier"`
	Personality     *string `json:"personality,omitempty"`
	Ideal           *string `json:"ideal,omitempty"`
	Bond            *string `json:"bond,omitempty"`
	Flaw            *string `json:"flaw,omitempty"`
	DeletedAt       *string `json:"deletedAt,omitempty"` // For soft delete
}

type Domain struct {
	ID             string           `json:"id"`
	Name           string           `json:"name"`
	Size           string           `json:"size"`
	BaseProsperity int              `json:"baseProsperity"`
	BaseEconomy    int              `json:"baseEconomy"`
	BaseMilitary   int              `json:"baseMilitary"`
	StoredEP       int              `json:"storedEP"`
	Buildings      []DomainBuilding `json:"buildings"`
	Council        []CouncilMember  `json:"council"`
	MonthLog       []string         `json:"monthLog"`
}
