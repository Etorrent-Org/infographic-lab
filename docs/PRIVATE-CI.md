# Validation et publication

La CI publique vérifie uniquement les tests indépendants du Design System privé.
La compilation, les tests visuels et navigateur sont exécutés dans le dépôt privé Platform Infra, sur un SHA public explicitement revu et la révision ET-REVISION. Aucun secret ET ni artefact privé dans ce dépôt public.

Avant chaque promotion, mettre à jour le SHA revu dans la CI privée et vérifier tous ses tests. Les publications déclenchées auparavant par main sont désormais manuelles. Les releases sur tags restent inchangées; ne pas créer de tag de release ni lancer un workflow nécessitant le vendor privé sans une procédure de build privée validée.
