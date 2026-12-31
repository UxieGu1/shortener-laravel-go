package factories

import (
	"crypto/rand"

	"go.laravel.com/factory"

	"app/models"
)

var Link = factory.New(func(fake *factory.Faker) models.Link {
	return models.Link{
		URL:       fake.URL(),
		Code:      rand.Text()[:8],
	}
})

