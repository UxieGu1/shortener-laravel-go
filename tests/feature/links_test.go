package feature_test

import (
	"testing"
	"time"

	"go.laravel.com/db"

	"app/database/factories"
	"app/models"
	"app/tests"
)

func TestHomePageShowsLinks(t *testing.T) {
	client := tests.New(t)

	client.Get("/").AssertInertia("Links/Index")
}

func TestStoreLinkCreatesLink(t *testing.T) {
	client := tests.New(t)

	res := client.PostJSON("/api/links", map[string]any{
		"url": "https://go.dev",
	})

	res.AssertCreated()
	client.AssertDatabaseHas("links", db.Values{
		"url": "https://go.dev",
	})
}

func TestStoreLinkRejectsInvalidURL(t *testing.T) {
	client := tests.New(t)

	res := client.PostJSON("/api/links", map[string]any{
		"url": "abc",
	})

	res.AssertUnprocessable()
	res.AssertInvalid("url")
}

func TestRedirectFollowsLink(t *testing.T) {
	client := tests.New(t)

	link := client.Create(factories.Link)

	res := client.Get("/" + link.Code)
	res.AssertRedirect(link.URL)
}

func TestRedirectIncrementsClickCount(t *testing.T) {
	client := tests.New(t)

	link := client.Create(factories.Link)

	res := client.Get("/" + link.Code)
	res.AssertRedirect(link.URL)

	client.AssertDatabaseHas("links", db.Values{
		"id":     link.ID,
		"clicks": 1,
	})
}

func TestRedirectReturnsNotFoundForMissingCode(t *testing.T) {
	client := tests.New(t)

	res := client.Get("/naoexiste")
	res.AssertNotFound()
}

func TestRedirectReturnsNotFoundForExpiredLink(t *testing.T) {
	client := tests.New(t)

	expiredAt := time.Now().Add(-1 * time.Hour)
	link := client.Create(factories.Link, func(l *models.Link) {
		l.ExpiresAt = &expiredAt
	})

	res := client.Get("/" + link.Code)
	res.AssertNotFound()
}
