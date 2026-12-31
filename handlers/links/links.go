package links

import (
	"app/models"
	"crypto/rand"
	"net/http"
	"time"

	"go.laravel.com/db"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"
)


type StoreLink struct {
	URL	   string     `json:"url"`
}

func (f *StoreLink) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.URL, rule.Required, rule.URL),
	)
}

func Store(r *web.Request) *web.Response {
	input, err := r.Validate[StoreLink]()
	if err != nil {
		return web.Fail(err)
	}

	link := models.Link{
		URL:  input.URL,
		Code: rand.Text()[:8],
	}

	if err := model.Create(r, &link); err != nil {
		return web.Fail(err)
	}

	return web.Created(link)
}

func Redirect(r *web.Request) *web.Response {
	code := r.PathValue("code")

	link, err := model.Query[models.Link]().WhereEq("code", code).First(r)
	if err != nil {
		if db.IsNotFound(err) {
			return web.Abort(http.StatusNotFound)
		}
		return web.Fail(err)
	}

	if link.ExpiresAt != nil && link.ExpiresAt.Before(time.Now()) {
		return web.Abort(http.StatusNotFound)
	}

	if err := model.Increment(r, &link, "clicks", 1); err != nil {
		return web.Fail(err)
	}

	return web.Redirect(link.URL)
}