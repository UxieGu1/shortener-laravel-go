package models

import "time"

type Link struct {
	ID        int64      `json:"id"`
	URL       string     `json:"url"`
	Code      string     `json:"code"`
	Clicks    int64      `json:"clicks" db:",default"`
	ExpiresAt *time.Time `json:"expires_at"`
	CreatedAt time.Time  `json:"created_at"`
	UpdatedAt time.Time  `json:"updated_at"`
}
